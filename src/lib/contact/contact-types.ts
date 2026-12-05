export const roleOptions = [
  "Founder / Entrepreneur",
  "Business Owner",
  "Corporate Professional",
  "Coach / Consultant",
  "Content Creator",
  "Influencer",
  "Other",
] as const;

export const audienceLocationOptions = [
  "Bangladesh",
  "International",
  "Both",
  "Other",
] as const;

export const serviceOptions = [
  "Personal Brand Strategy",
  "Brand Positioning",
  "Content Strategy",
  "Scriptwriting",
  "Video Production",
  "Video Editing & Motion Graphics",
  "Content Distribution",
  "Audience Growth Strategy",
  "Full-Service Personal Branding",
  "Not Sure Yet",
] as const;

export const packageOptions = [
  "Not Sure Yet",
  "Bangladesh Starter — ৳30,000/month",
  "Bangladesh Growth — ৳50,000/month",
  "Bangladesh Authority — ৳80,000/month",
  "International Starter — $750/month",
  "International Growth — $1,500/month",
  "International Authority — $2,500/month",
  "Custom Requirement",
] as const;

export const budgetOptions = [
  "Not Decided Yet",
  "Under ৳30,000 / month",
  "৳30,000–৳50,000 / month",
  "৳50,000–৳80,000 / month",
  "Above ৳80,000 / month",
  "$750–$1,500 / month",
  "$1,500–$2,500 / month",
  "Above $2,500 / month",
  "Custom Budget",
] as const;

export type RoleOption = (typeof roleOptions)[number];
export type AudienceLocationOption = (typeof audienceLocationOptions)[number];
export type ServiceOption = (typeof serviceOptions)[number];
export type PackageOption = (typeof packageOptions)[number];
export type BudgetOption = (typeof budgetOptions)[number];

export type ProjectInquiryInput = {
  fullName: string;
  workEmail: string;
  phone: string;
  brandName: string;
  profileUrl: string;
  role: "" | RoleOption;
  industry: string;
  audienceLocation: "" | AudienceLocationOption;
  servicesNeeded: ServiceOption[];
  packagePreference: PackageOption;
  budget: BudgetOption;
  goals: string;
  notes: string;
  consent: boolean;
};

export type ProjectInquiryErrors = Partial<Record<keyof ProjectInquiryInput, string>>;

export type SubmitProjectInquiryResult =
  | { ok: true }
  | { ok: false; code: "not_configured" | "validation" | "network"; message: string };

export const initialProjectInquiryInput: ProjectInquiryInput = {
  fullName: "",
  workEmail: "",
  phone: "",
  brandName: "",
  profileUrl: "",
  role: "",
  industry: "",
  audienceLocation: "",
  servicesNeeded: [],
  packagePreference: "Not Sure Yet",
  budget: "Not Decided Yet",
  goals: "",
  notes: "",
  consent: false,
};

export function getPackageOptionFromParams(market: string | null, pkg: string | null): PackageOption {
  const key = `${market ?? ""}:${pkg ?? ""}`.toLowerCase();
  const map: Record<string, PackageOption> = {
    "bangladesh:starter": "Bangladesh Starter — ৳30,000/month",
    "bangladesh:growth": "Bangladesh Growth — ৳50,000/month",
    "bangladesh:authority": "Bangladesh Authority — ৳80,000/month",
    "international:starter": "International Starter — $750/month",
    "international:growth": "International Growth — $1,500/month",
    "international:authority": "International Authority — $2,500/month",
  };
  return map[key] ?? "Not Sure Yet";
}
