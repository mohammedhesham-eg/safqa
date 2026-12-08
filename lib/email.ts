type SendArgs = {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
};

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

export async function sendEmail({ to, subject, html, replyTo }: SendArgs) {
  const apiKey = process.env.BREVO_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    throw new Error("email is not configured: BREVO_API_KEY or EMAIL_FROM is missing");
  }

  const response = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: process.env.EMAIL_FROM_NAME ?? "Safqa", email: from },
      to: [{ email: to }],
      replyTo: replyTo ? { email: replyTo } : undefined,
      subject,
      htmlContent: html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`email failed (${response.status}): ${detail.slice(0, 200)}`);
  }
}
