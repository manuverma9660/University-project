import "server-only";
import { createHash } from "node:crypto";

type CloudinaryConfig = { cloudName: string; apiKey: string; apiSecret: string };

function getConfig(): CloudinaryConfig | null {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  return cloudName && apiKey && apiSecret ? { cloudName, apiKey, apiSecret } : null;
}

export function isCloudinaryConfigured() {
  return getConfig() !== null;
}

function apiSignature(params: Record<string, string>, secret: string) {
  const serialized = Object.entries(params)
    .filter(([, value]) => value !== "")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("&");
  return createHash("sha1").update(`${serialized}${secret}`).digest("hex");
}

function cloudinaryRef(publicId: string, format: string) {
  return `cloudinary:image:${publicId}:${format}`;
}

export function parseCloudinaryRef(value: string) {
  const match = /^cloudinary:image:(.+):([a-zA-Z0-9]+)$/.exec(value);
  return match ? { publicId: match[1], format: match[2].toLowerCase() } : null;
}

export async function uploadCloudinaryImage(file: File, publicId: string) {
  const config = getConfig();
  if (!config) throw new Error("Cloudinary is not configured.");

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signedParams = { public_id: publicId, timestamp, type: "authenticated" };
  const body = new FormData();
  body.set("file", file);
  body.set("api_key", config.apiKey);
  body.set("timestamp", timestamp);
  body.set("public_id", publicId);
  body.set("type", "authenticated");
  body.set("signature", apiSignature(signedParams, config.apiSecret));

  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/upload`, {
    method: "POST",
    body,
    cache: "no-store",
  });
  const responseText = await response.text();
  let result: { public_id?: string; format?: string; type?: string; error?: { message?: string } } | null = null;
  try { result = JSON.parse(responseText); } catch { /* Non-JSON provider responses are included in the safe development diagnostic. */ }
  if (!response.ok || !result?.public_id || !result.format || result.type !== "authenticated") {
    const detail = result?.error?.message || responseText.trim().slice(0, 240) || "Empty Cloudinary response.";
    console.error("Cloudinary image upload failed:", response.status, detail);
    throw new Error(`Cloudinary returned HTTP ${response.status}: ${detail}`);
  }
  return cloudinaryRef(result.public_id, result.format);
}

export function cloudinarySignedImageUrl(reference: string) {
  const config = getConfig();
  const asset = parseCloudinaryRef(reference);
  if (!config || !asset) return null;

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const expiresAt = (Number(timestamp) + 10 * 60).toString();
  const params = {
    expires_at: expiresAt,
    format: asset.format,
    public_id: asset.publicId,
    timestamp,
    type: "authenticated",
  };
  const signature = apiSignature(params, config.apiSecret);
  const query = new URLSearchParams({ ...params, signature, api_key: config.apiKey });
  return `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/download?${query.toString()}`;
}

export async function deleteCloudinaryImage(reference: string) {
  const config = getConfig();
  const asset = parseCloudinaryRef(reference);
  if (!config || !asset) throw new Error("Cloudinary document configuration is missing.");

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signedParams = { public_id: asset.publicId, timestamp, type: "authenticated" };
  const body = new FormData();
  body.set("api_key", config.apiKey);
  body.set("timestamp", timestamp);
  body.set("public_id", asset.publicId);
  body.set("type", "authenticated");
  body.set("signature", apiSignature(signedParams, config.apiSecret));
  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/destroy`, {
    method: "POST",
    body,
    cache: "no-store",
  });
  const result = await response.json().catch(() => null) as { result?: string; error?: { message?: string } } | null;
  if (!response.ok || result?.result !== "ok" && result?.result !== "not found") {
    console.error("Cloudinary image delete failed:", response.status, result?.error?.message || "Unknown error");
    throw new Error("Could not delete the Cloudinary image.");
  }
}
