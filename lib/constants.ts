export const GOVERNORATES = [
  "Cairo", "Giza", "Alexandria", "Qalyubia", "Port Said", "Suez", "Damietta",
  "Dakahlia", "Sharqia", "Gharbia", "Monufia", "Beheira", "Kafr El Sheikh",
  "Ismailia", "Fayoum", "Beni Suef", "Minya", "Asyut", "Sohag", "Qena",
  "Luxor", "Aswan", "Red Sea", "New Valley", "Matrouh", "North Sinai", "South Sinai",
] as const;

export const GOVERNORATE_LABELS: Record<string, string> = {
  Cairo: "القاهرة", Giza: "الجيزة", Alexandria: "الإسكندرية", Qalyubia: "القليوبية",
  "Port Said": "بورسعيد", Suez: "السويس", Damietta: "دمياط", Dakahlia: "الدقهلية",
  Sharqia: "الشرقية", Gharbia: "الغربية", Monufia: "المنوفية", Beheira: "البحيرة",
  "Kafr El Sheikh": "كفر الشيخ", Ismailia: "الإسماعيلية", Fayoum: "الفيوم",
  "Beni Suef": "بني سويف", Minya: "المنيا", Asyut: "أسيوط", Sohag: "سوهاج",
  Qena: "قنا", Luxor: "الأقصر", Aswan: "أسوان", "Red Sea": "البحر الأحمر",
  "New Valley": "الوادي الجديد", Matrouh: "مطروح", "North Sinai": "شمال سيناء",
  "South Sinai": "جنوب سيناء",
};

export const INDUSTRIES = [
  "Cafe and restaurant", "Pharmacy", "Retail shop", "Supermarket", "Factory",
  "Services", "Clinic", "Education", "E-commerce", "Logistics", "Other",
] as const;

export const INDUSTRY_LABELS: Record<string, string> = {
  "Cafe and restaurant": "كافيه أو مطعم", Pharmacy: "صيدلية", "Retail shop": "محل تجاري",
  Supermarket: "سوبر ماركت", Factory: "مصنع", Services: "خدمات", Clinic: "عيادة",
  Education: "تعليم", "E-commerce": "تجارة إلكترونية", Logistics: "لوجستيات", Other: "حاجة تانية",
};

export const COUNTRIES = [
  "EG", "SA", "AE", "KW", "QA", "BH", "OM", "JO", "LB", "MA", "TN", "DZ",
  "US", "GB", "DE", "FR", "TR", "IN", "Other",
] as const;

export const COUNTRY_LABELS: Record<string, string> = {
  EG: "مصر", SA: "السعودية", AE: "الإمارات", KW: "الكويت", QA: "قطر", BH: "البحرين",
  OM: "عمان", JO: "الأردن", LB: "لبنان", MA: "المغرب", TN: "تونس", DZ: "الجزائر",
  US: "أمريكا", GB: "بريطانيا", DE: "ألمانيا", FR: "فرنسا", TR: "تركيا", IN: "الهند",
  Other: "بلد تانية",
};
