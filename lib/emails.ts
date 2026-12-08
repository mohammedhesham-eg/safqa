import { sendEmail } from "@/lib/email";
import { brand } from "@/lib/brand";

const wrapper = (body: string) => `
  <div dir="rtl" style="font-family:system-ui,sans-serif;line-height:1.7;color:#111">
    <h2 style="margin:0 0 12px">${brand.nameAr} · ${brand.name}</h2>
    ${body}
    <hr style="margin:24px 0;border:none;border-top:1px solid #e5e5e5" />
    <p style="font-size:12px;color:#666">${brand.creditLine}</p>
  </div>
`;

export async function sendBusinessApproved(to: string, title: string) {
  await sendEmail({
    to,
    subject: `${title} اتنشر على ${brand.nameAr}`,
    html: wrapper(
      `<p>بيزنسك <strong>${title}</strong> بقى ظاهر للمشتريين على ${brand.nameAr}.</p>`,
    ),
  });
}

export async function sendBusinessRejected(to: string, title: string, reason: string) {
  await sendEmail({
    to,
    subject: `${title} محتاج تعديل قبل النشر`,
    html: wrapper(
      `<p>مقدرناش ننشر <strong>${title}</strong>.</p><p><strong>السبب:</strong> ${reason}</p><p>تقدر تعدّل البيزنس وتبعته للمراجعة تاني.</p>`,
    ),
  });
}

export async function sendPurchaseRequestToAdmin(input: {
  adminEmail: string;
  businessTitle: string;
  buyerName: string;
  buyerEmail: string;
  buyerCountry: string;
  message: string;
}) {
  await sendEmail({
    to: input.adminEmail,
    replyTo: input.buyerEmail,
    subject: `طلب شراء جديد: ${input.businessTitle}`,
    html: wrapper(`
      <p><strong>${input.buyerName}</strong> (${input.buyerCountry}) عايز يشتري <strong>${input.businessTitle}</strong>.</p>
      <p>${input.message}</p>
      <p>رد على الإيميل ده عشان تكلّم المشتري على طول.</p>
    `),
  });
}

export async function sendPurchaseRequestAck(to: string, businessTitle: string) {
  await sendEmail({
    to,
    subject: `وصلنا طلبك على ${businessTitle}`,
    html: wrapper(
      `<p>طلبك على <strong>${businessTitle}</strong> اتسجل. الفريق هيتواصل معاك على الإيميل ده.</p>`,
    ),
  });
}

export async function sendNewListingToAdmin(input: {
  adminEmail: string;
  businessTitle: string;
  sellerName: string;
}) {
  await sendEmail({
    to: input.adminEmail,
    subject: `محتاج مراجعة: ${input.businessTitle}`,
    html: wrapper(
      `<p><strong>${input.sellerName}</strong> بعت <strong>${input.businessTitle}</strong> للمراجعة.</p>`,
    ),
  });
}
