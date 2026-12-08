import { sendEmail } from "@/lib/email";
import { brand } from "@/lib/brand";

export async function sendPurchaseRequestToAdmin(input: {
  adminEmail: string;
  businessTitle: string;
  buyerName: string;
  buyerEmail: string;
  message: string;
  requestId: string;
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return sendEmail({
    to: input.adminEmail,
    subject: `طلب شراء جديد: ${input.businessTitle}`,
    html: `
      <h2>طلب شراء جديد</h2>
      <p><strong>البيزنس:</strong> ${input.businessTitle}</p>
      <p><strong>المشتري:</strong> ${input.buyerName} (${input.buyerEmail})</p>
      <p><strong>الرسالة:</strong></p>
      <p>${input.message.replace(/\n/g, "<br />")}</p>
      <p><a href="${siteUrl}/admin/requests">افتح صفحة الطلبات</a></p>
      <p style="color:#666;font-size:12px">${brand.creditLine}</p>
    `,
  });
}
