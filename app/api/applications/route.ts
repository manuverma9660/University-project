import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { deleteCloudinaryImage, isCloudinaryConfigured, uploadCloudinaryImage } from "@/lib/cloudinary";
import { sendAdmissionsNotification } from "@/lib/email-notifications";

export const runtime = "nodejs";

const maxFileSize = 5 * 1024 * 1024;
const allowedFiles = new Set(["application/pdf", "image/jpeg", "image/png"]);
const programmes: Record<string, string[]> = {
  embryology: ["B.Sc.", "M.Sc.", "PG Diploma", "Ph.D."],
  "stem-cell": ["B.Sc.", "M.Sc."],
  nutrition: ["B.Sc.", "M.Sc."],
  cancer: ["B.Sc.", "M.Sc."],
  btech: ["B.Tech"],
};
const programmeNames: Record<string, string> = {
  embryology: "Clinical Embryology & ART",
  "stem-cell": "Stem Cell & Regenerative Medicine",
  nutrition: "Nutrigenetics & Personalised Nutrition",
  cancer: "Cancer Biology",
  btech: "Stem Cell & Tissue Engineering",
};
const campuses = new Set(["bhopal", "shimla", "hoshiarpur", "mohali", "cvru", "aisect"]);

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key
    ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
    : null;
}

function clean(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

async function hasExpectedSignature(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  if (file.type === "application/pdf") return String.fromCharCode(...bytes.slice(0, 5)) === "%PDF-";
  if (file.type === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (file.type === "image/png") return [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte);
  return false;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16 * 1024 * 1024) {
    return NextResponse.json({ error: "Please upload no more than three documents, up to 5 MB each." }, { status: 413 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Please check the application form and try again." }, { status: 400 });
  }

  const name = clean(form.get("name"), 100);
  const phone = clean(form.get("phone"), 10);
  const email = clean(form.get("email"), 254).toLowerCase();
  const programme = clean(form.get("programme"), 40);
  const course = clean(form.get("course"), 40);
  const campus = clean(form.get("campus"), 30);
  const consent = form.get("consent") === "on";
  const files = form.getAll("documents").filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (name.length < 2 || !/^[6-9][0-9]{9}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid name, 10-digit mobile number and email address." }, { status: 400 });
  }
  if (!programmes[programme] || !programmes[programme].includes(course) || !campuses.has(campus) || !consent) {
    return NextResponse.json({ error: "Please select a valid programme, course and campus, and accept the contact consent." }, { status: 400 });
  }
  if (files.length > 3 || files.some(file => file.size > maxFileSize || !allowedFiles.has(file.type))) {
    return NextResponse.json({ error: "Upload up to three PDF, JPG or PNG documents (5 MB maximum each)." }, { status: 400 });
  }
  for (const file of files) {
    if (!await hasExpectedSignature(file)) {
      return NextResponse.json({ error: "One of your files does not match its selected document type. Please choose a valid PDF, JPG or PNG." }, { status: 400 });
    }
  }
  if (files.some(file => file.type === "image/jpeg" || file.type === "image/png") && !isCloudinaryConfigured()) {
    return NextResponse.json({ error: "Image document storage is not configured. Please contact admissions or try again later." }, { status: 503 });
  }

  const supabase = getAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Application storage is not configured yet. Please contact admissions." }, { status: 503 });
  }

  const reference = `ITHS-${crypto.randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
  const { data: application, error: insertError } = await supabase.from("applications").insert({
    reference,
    full_name: name,
    phone,
    email,
    programme: programmeNames[programme],
    course,
    campus,
    consent,
  }).select("id").single();

  if (insertError || !application) {
    console.error("Supabase application insert failed:", insertError?.code, insertError?.message);
    if (insertError?.code === "42P01" || insertError?.code === "PGRST205") {
      return NextResponse.json({ error: "The applications table was not found. Run the full Supabase schema.sql, then try again." }, { status: 503 });
    }
    if (insertError?.code === "42501" || insertError?.code === "PGRST301") {
      return NextResponse.json({ error: "The server Supabase key cannot write applications. Set SUPABASE_SERVICE_ROLE_KEY to the project's service role secret and restart the dev server." }, { status: 503 });
    }
    if (insertError?.message?.includes("fetch failed")) {
      return NextResponse.json({ error: "The app could not connect to Supabase. Check NEXT_PUBLIC_SUPABASE_URL and your network connection." }, { status: 503 });
    }
    return NextResponse.json({ error: "We could not save your application. Please check the Supabase server log and try again." }, { status: 500 });
  }

  const uploadedPaths: string[] = [];
  const uploadedCloudinaryRefs: string[] = [];
  const documentRows: { application_id: string; original_name: string; storage_path: string; mime_type: string; size_bytes: number }[] = [];
  for (const file of files) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120) || "document";
    if (file.type === "image/jpeg" || file.type === "image/png") {
      try {
        const reference = await uploadCloudinaryImage(file, `iths-application-documents/${application.id}/${crypto.randomUUID()}`);
        uploadedCloudinaryRefs.push(reference);
        documentRows.push({ application_id: application.id, original_name: safeName, storage_path: reference, mime_type: file.type, size_bytes: file.size });
        continue;
      } catch (error) {
        await Promise.all(uploadedCloudinaryRefs.map(reference => deleteCloudinaryImage(reference).catch(() => undefined)));
        await supabase.storage.from("application-documents").remove(uploadedPaths);
        await supabase.from("applications").delete().eq("id", application.id);
        const detail = error instanceof Error ? error.message : "Unknown Cloudinary error.";
        console.error("Application image upload failed:", detail);
        return NextResponse.json({
          error: process.env.NODE_ENV === "development" ? detail : "We could not upload your image documents. Please try again.",
        }, { status: 502 });
      }
    }

    const path = `${application.id}/${crypto.randomUUID()}-${safeName}`;
    const { error } = await supabase.storage.from("application-documents").upload(path, file, { contentType: file.type, upsert: false });
    if (error) {
      await Promise.all(uploadedCloudinaryRefs.map(reference => deleteCloudinaryImage(reference).catch(() => undefined)));
      await supabase.storage.from("application-documents").remove(uploadedPaths);
      await supabase.from("applications").delete().eq("id", application.id);
      console.error("Supabase application document upload failed:", error.name);
      return NextResponse.json({ error: "We could not upload your documents. Please try again." }, { status: 500 });
    }
    uploadedPaths.push(path);
    documentRows.push({ application_id: application.id, original_name: safeName, storage_path: path, mime_type: file.type, size_bytes: file.size });
  }

  if (documentRows.length) {
    const { error } = await supabase.from("application_documents").insert(documentRows);
    if (error) {
      await Promise.all(uploadedCloudinaryRefs.map(reference => deleteCloudinaryImage(reference).catch(() => undefined)));
      await supabase.storage.from("application-documents").remove(uploadedPaths);
      await supabase.from("applications").delete().eq("id", application.id);
      console.error("Supabase application document record failed:", error.code);
      return NextResponse.json({ error: "We could not save your documents. Please try again." }, { status: 500 });
    }
  }

  await sendAdmissionsNotification({
    subject: `New application ${reference}: ${name}`,
    text: [
      "A new application was submitted on the ITHS website.",
      "",
      `Reference: ${reference}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Programme: ${programmeNames[programme]}`,
      `Course: ${course}`,
      `Campus: ${campus}`,
      `Supporting documents: ${files.length ? files.map(file => file.name).join(", ") : "None"}`,
    ].join("\n"),
  });

  return NextResponse.json({ ok: true, reference, status: "received" }, { status: 201 });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const reference = (url.searchParams.get("reference") || "").trim().toUpperCase();
  const email = (url.searchParams.get("email") || "").trim().toLowerCase();
  if (!/^ITHS-[A-F0-9]{10}$/.test(reference) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter your application reference and the email used to apply." }, { status: 400 });
  }
  const supabase = getAdminClient();
  if (!supabase) return NextResponse.json({ error: "Application tracking is not configured yet." }, { status: 503 });

  const { data, error } = await supabase.from("applications").select("reference, programme, course, campus, status, created_at, updated_at").eq("reference", reference).eq("email", email).maybeSingle();
  if (error) {
    console.error("Supabase application lookup failed:", error.code, error.message);
    return NextResponse.json({ error: "We could not retrieve your application status. Please try again." }, { status: 500 });
  }
  if (!data) return NextResponse.json({ error: "We could not find an application with those details." }, { status: 404 });
  return NextResponse.json({ application: data });
}
