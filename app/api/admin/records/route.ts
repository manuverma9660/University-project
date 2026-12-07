import { NextResponse } from "next/server";
import { getAdminDataClient, getAdminSession, isAdminEmail } from "@/lib/supabase/admin";
import { deleteCloudinaryImage, parseCloudinaryRef } from "@/lib/cloudinary";

export const runtime = "nodejs";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function DELETE(request: Request) {
  const { user } = await getAdminSession();
  if (!user || !isAdminEmail(user.email)) {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  let body: { type?: string; id?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid delete request." }, { status: 400 });
  }
  if (!uuidPattern.test(body.id || "") || !["application", "document", "enquiry"].includes(body.type || "")) {
    return NextResponse.json({ error: "Choose a valid record to delete." }, { status: 400 });
  }

  const supabase = getAdminDataClient();
  if (!supabase) return NextResponse.json({ error: "Admin data access is not configured." }, { status: 503 });

  if (body.type === "application") {
    const { data: documents, error: lookupError } = await supabase
      .from("application_documents").select("storage_path").eq("application_id", body.id);
    if (lookupError) return NextResponse.json({ error: "Could not find linked application files." }, { status: 500 });
    const paths = (documents ?? []).map(document => document.storage_path).filter(path => !parseCloudinaryRef(path));
    const cloudinaryRefs = (documents ?? []).map(document => document.storage_path).filter(path => parseCloudinaryRef(path));
    try {
      await Promise.all(cloudinaryRefs.map(deleteCloudinaryImage));
    } catch {
      return NextResponse.json({ error: "Could not remove linked Cloudinary images. The application was kept." }, { status: 500 });
    }
    if (paths.length) {
      const { error: storageError } = await supabase.storage.from("application-documents").remove(paths);
      if (storageError) return NextResponse.json({ error: "Could not remove linked files. The application was kept." }, { status: 500 });
    }
    const { data, error } = await supabase.from("applications").delete().eq("id", body.id).select("id");
    if (error) return NextResponse.json({ error: "Could not delete the application record." }, { status: 500 });
    if (!data?.length) return NextResponse.json({ error: "Application not found." }, { status: 404 });
  } else if (body.type === "document") {
    const { data: document, error: lookupError } = await supabase
      .from("application_documents").select("storage_path").eq("id", body.id).maybeSingle();
    if (lookupError) return NextResponse.json({ error: "Could not find the document." }, { status: 500 });
    if (!document) return NextResponse.json({ error: "Document not found." }, { status: 404 });
    if (parseCloudinaryRef(document.storage_path)) {
      try {
        await deleteCloudinaryImage(document.storage_path);
      } catch {
        return NextResponse.json({ error: "Could not remove the stored Cloudinary image. The record was kept." }, { status: 500 });
      }
    } else {
      const { error: storageError } = await supabase.storage.from("application-documents").remove([document.storage_path]);
      if (storageError) return NextResponse.json({ error: "Could not remove the stored file. The record was kept." }, { status: 500 });
    }
    const { error } = await supabase.from("application_documents").delete().eq("id", body.id);
    if (error) return NextResponse.json({ error: "Could not delete the document record." }, { status: 500 });
  } else {
    const { data, error } = await supabase.from("enquiries").delete().eq("id", body.id).select("id");
    if (error) return NextResponse.json({ error: "Could not delete the enquiry." }, { status: 500 });
    if (!data?.length) return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}

export async function PATCH(request: Request) {
  const { user } = await getAdminSession();
  if (!user || !isAdminEmail(user.email)) {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  let body: { type?: string; id?: string; values?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid update request." }, { status: 400 });
  }
  if (!uuidPattern.test(body.id || "") || body.type !== "application") {
    return NextResponse.json({ error: "Choose a valid record to update." }, { status: 400 });
  }

  const supabase = getAdminDataClient();
  if (!supabase) return NextResponse.json({ error: "Admin data access is not configured." }, { status: 503 });

  if (body.type === "application") {
    const values = body.values || {};
    const allowedStatuses = ["received", "under_review", "documents_required", "shortlisted", "accepted", "rejected", "withdrawn"];
    const fields = ["full_name", "phone", "email", "programme", "course", "campus"] as const;
    const update: Record<string, string> = {};
    for (const field of fields) {
      if (typeof values[field] !== "string" || !values[field].trim()) {
        return NextResponse.json({ error: `Enter a valid ${field.replaceAll("_", " ")}.` }, { status: 400 });
      }
      update[field] = values[field].trim();
    }
    if (typeof values.status !== "string" || !allowedStatuses.includes(values.status)) {
      return NextResponse.json({ error: "Choose a valid application status." }, { status: 400 });
    }
    if (!/^[6-9][0-9]{9}$/.test(update.phone)) return NextResponse.json({ error: "Enter a valid 10-digit mobile number." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(update.email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    if (!["bhopal", "shimla", "hoshiarpur", "mohali", "cvru", "aisect"].includes(update.campus)) return NextResponse.json({ error: "Choose a valid campus." }, { status: 400 });
    update.status = values.status;
    const { data, error } = await supabase.from("applications").update(update).eq("id", body.id).select("id");
    if (error) return NextResponse.json({ error: "Could not update the application." }, { status: 500 });
    if (!data?.length) return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
