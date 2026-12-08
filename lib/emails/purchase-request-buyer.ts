import { sendEmail } from "@/lib/email";
import { brand } from "@/lib/brand";

export async function sendPurchaseRequestAck(email: string, businessTitle: string) {
  return sendEmail({
    to: email,
    subject: `وصلنا طلبك على ${businessTitle}`,
    html: `
      <h2>طلبك بقى مع فريقنا</h2>
      <p>وصلنا طلب الشراء بتاعك على <strong>${businessTitle}</strong>.</p>
      <p>اللي بعده: فريقنا بيراجع الطلب وبيكلمك إنت والبايع مباشرة. مفيش أي دفع على الموقع.</p>
      <p style="color:#666;font-size:12px">${brand.creditLine}</p>
    `,
  });
}
