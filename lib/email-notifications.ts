import nodemailer from "nodemailer";

type NotificationEmail = {
  subject: string;
  text: string;
};

/** Send admissions alerts through the institution's Gmail account. */
export async function sendAdmissionsNotification({ subject, text }: NotificationEmail) {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  const to = process.env.ADMISSIONS_NOTIFICATION_EMAIL?.trim() || gmailUser;

  if (!gmailUser || !appPassword || !to) {
    console.warn("Admissions email notification skipped: configure GMAIL_USER, GMAIL_APP_PASSWORD, and ADMISSIONS_NOTIFICATION_EMAIL.");
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: appPassword },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transporter.sendMail({
      from: `ITHS Website <${gmailUser}>`,
      to,
      subject,
      text,
    });
    return true;
  } catch (error) {
    console.error("Admissions Gmail notification failed:", error instanceof Error ? error.message : "Unknown Gmail SMTP error.");
    return false;
  } finally {
    transporter.close();
  }
}
