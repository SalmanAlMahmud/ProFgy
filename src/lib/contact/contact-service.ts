import { validateProjectInquiry, hasErrors } from "./contact-schema";
import type { ProjectInquiryInput, SubmitProjectInquiryResult } from "./contact-types";

export async function submitProjectInquiry(input: ProjectInquiryInput): Promise<SubmitProjectInquiryResult> {
  const errors = validateProjectInquiry(input);
  if (hasErrors(errors)) {
    return { ok: false, code: "validation", message: "Please fix the highlighted fields and try again." };
  }

  // No inquiry API route, email service, database, or verified third-party form endpoint
  // is configured in this repository. Keep this as the single integration point.
  return {
    ok: false,
    code: "not_configured",
    message:
      "This inquiry could not be delivered because no submission service is configured yet. Your details are still here—please copy them or try again after a contact channel is connected.",
  };
}
