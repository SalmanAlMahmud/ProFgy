import { initialProjectInquiryInput, type ProjectInquiryErrors, type ProjectInquiryInput } from "./contact-types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateProjectInquiry(input: ProjectInquiryInput): ProjectInquiryErrors {
  const errors: ProjectInquiryErrors = {};
  if (!input.fullName.trim()) errors.fullName = "Full name is required.";
  if (!input.workEmail.trim()) errors.workEmail = "Work email is required.";
  else if (!emailPattern.test(input.workEmail.trim())) errors.workEmail = "Enter a valid email address.";
  if (!input.role) errors.role = "Please select the option that best describes you.";
  if (!input.goals.trim()) errors.goals = "Please tell us what you are trying to achieve.";
  if (!input.consent) errors.consent = "Consent is required before submitting this inquiry.";
  if (input.profileUrl.trim()) {
    try {
      const url = new URL(input.profileUrl.trim());
      if (!["http:", "https:"].includes(url.protocol)) throw new Error("bad protocol");
    } catch {
      errors.profileUrl = "Enter a valid URL (including https://).";
    }
  }
  return errors;
}

export function hasErrors(errors: ProjectInquiryErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export { initialProjectInquiryInput };
