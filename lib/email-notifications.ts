type NotificationEmail = {
  subject: string;
  text: string;
};

/** Send an admissions alert through Resend. Missing mail configuration never blocks form submission. */
export async function sendAdmissionsNotification({ subject, text }: NotificationEmail) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ADMISSIONS_NOTIFICATION_EMAIL || process.env.ADMIN_EMAIL;
  const from = process.env.EMAIL_FROM || "ITHS Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.warn("Admissions email notification skipped: configure RESEND_API_KEY and ADMISSIONS_NOTIFICATION_EMAIL.");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, text }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("Admissions email notification failed:", response.status, (await response.text()).slice(0, 500));
      return false;
    }
    return true;
  } catch (error) {
    console.error("Admissions email notification failed:", error instanceof Error ? error.message : "Unknown email error.");
    return false;
  }
}
