"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { submitProjectInquiry } from "@/lib/contact/contact-service";
import { hasErrors, validateProjectInquiry } from "@/lib/contact/contact-schema";
import {
  audienceLocationOptions,
  budgetOptions,
  getPackageOptionFromParams,
  initialProjectInquiryInput,
  packageOptions,
  roleOptions,
  serviceOptions,
  type ProjectInquiryErrors,
  type ProjectInquiryInput,
  type ServiceOption,
} from "@/lib/contact/contact-types";

function FieldLabel({ htmlFor, children, required = false, optional = false }: { htmlFor: string; children: string; required?: boolean; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="text-body-sm font-medium text-deep-amethyst">
      {children} {required ? <span className="text-amethyst">*</span> : null}
      {optional ? <span className="font-normal text-muted-foreground">(optional)</span> : null}
    </label>
  );
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={id} className="mt-2 text-body-sm text-error" role="alert">{message}</p>;
}

const inputClass = "mt-2 min-h-12 w-full border border-border-strong bg-background px-4 py-3 text-body text-foreground placeholder:text-muted-foreground/80 transition-ui-fast focus:border-amethyst focus:outline-none";
const selectClass = `${inputClass} pr-10`;

function ProjectInquiryFormInner() {
  const searchParams = useSearchParams();
  const preselectedPackage = useMemo(
    () => getPackageOptionFromParams(searchParams.get("market"), searchParams.get("package")),
    [searchParams],
  );
  const [input, setInput] = useState<ProjectInquiryInput>({ ...initialProjectInquiryInput, packagePreference: preselectedPackage });
  const [errors, setErrors] = useState<ProjectInquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState<string>("");

  function setField<K extends keyof ProjectInquiryInput>(key: K, value: ProjectInquiryInput[K]) {
    setInput((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function toggleService(service: ServiceOption) {
    setInput((prev) => {
      const exists = prev.servicesNeeded.includes(service);
      return { ...prev, servicesNeeded: exists ? prev.servicesNeeded.filter((s) => s !== service) : [...prev.servicesNeeded, service] };
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validateProjectInquiry(input);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      setStatus("error");
      setSubmitMessage("Please fix the highlighted fields before submitting.");
      return;
    }
    setStatus("submitting");
    setSubmitMessage("");
    const result = await submitProjectInquiry(input);
    if (!result.ok) {
      setStatus("error");
      setSubmitMessage(result.message);
      return;
    }
    setStatus("idle");
  }

  return (
    <section id="project-inquiry" aria-labelledby="project-inquiry-heading" className="py-12 lg:py-16 lg:pl-10 xl:pl-14">
      <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
        Project inquiry
      </p>
      <h2 id="project-inquiry-heading" className="mt-5 max-w-2xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">Tell us about your project.</h2>
      <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">A few details will help us understand your needs and prepare a more relevant response.</p>

      <form className="mt-10 space-y-10" onSubmit={onSubmit} noValidate>
        <div className="space-y-5">
          <div>
            <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">A. Your details</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="fullName" required>Full Name</FieldLabel>
              <input id="fullName" name="fullName" autoComplete="name" required className={inputClass} value={input.fullName} onChange={(e) => setField("fullName", e.target.value)} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} />
              <ErrorText id="fullName-error" message={errors.fullName} />
            </div>
            <div>
              <FieldLabel htmlFor="workEmail" required>Work Email</FieldLabel>
              <input id="workEmail" name="workEmail" type="email" autoComplete="email" required className={inputClass} value={input.workEmail} onChange={(e) => setField("workEmail", e.target.value)} aria-invalid={!!errors.workEmail} aria-describedby={errors.workEmail ? "workEmail-error" : undefined} />
              <ErrorText id="workEmail-error" message={errors.workEmail} />
            </div>
            <div>
              <FieldLabel htmlFor="phone" optional>Phone / WhatsApp</FieldLabel>
              <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} value={input.phone} onChange={(e) => setField("phone", e.target.value)} />
            </div>
            <div>
              <FieldLabel htmlFor="brandName" optional>Company / Personal Brand Name</FieldLabel>
              <input id="brandName" name="brandName" autoComplete="organization" className={inputClass} value={input.brandName} onChange={(e) => setField("brandName", e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel htmlFor="profileUrl" optional>Website or Social Profile URL</FieldLabel>
              <input id="profileUrl" name="profileUrl" type="url" placeholder="https://" className={inputClass} value={input.profileUrl} onChange={(e) => setField("profileUrl", e.target.value)} aria-invalid={!!errors.profileUrl} aria-describedby={errors.profileUrl ? "profileUrl-error" : undefined} />
              <ErrorText id="profileUrl-error" message={errors.profileUrl} />
            </div>
          </div>
        </div>

        <div className="space-y-5 border-t border-border-strong pt-8">
          <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">B. Your brand</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="role" required>What best describes you?</FieldLabel>
              <select id="role" name="role" required className={selectClass} value={input.role} onChange={(e) => setField("role", e.target.value as ProjectInquiryInput["role"])} aria-invalid={!!errors.role} aria-describedby={errors.role ? "role-error" : undefined}>
                <option value="">Select an option</option>
                {roleOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
              <ErrorText id="role-error" message={errors.role} />
            </div>
            <div>
              <FieldLabel htmlFor="industry" optional>What industry are you in?</FieldLabel>
              <input id="industry" name="industry" className={inputClass} value={input.industry} onChange={(e) => setField("industry", e.target.value)} placeholder="e.g. Technology, consulting, education" />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel htmlFor="audienceLocation" optional>Where is your primary audience located?</FieldLabel>
              <select id="audienceLocation" name="audienceLocation" className={selectClass} value={input.audienceLocation} onChange={(e) => setField("audienceLocation", e.target.value as ProjectInquiryInput["audienceLocation"])}>
                <option value="">Select an option</option>
                {audienceLocationOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </div>
          </div>
        </div>

        <fieldset className="space-y-5 border-t border-border-strong pt-8">
          <legend className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">C. What do you need?</legend>
          <p className="text-body-sm text-muted-foreground">Select all that apply.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {serviceOptions.map((service) => {
              const checked = input.servicesNeeded.includes(service);
              return (
                <label key={service} className="flex min-h-11 items-start gap-3 border border-border-strong bg-surface-muted/35 px-4 py-3 text-body-sm text-foreground">
                  <input type="checkbox" className="mt-1 size-4 accent-[var(--amethyst)]" checked={checked} onChange={() => toggleService(service)} />
                  <span>{service}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="space-y-5 border-t border-border-strong pt-8">
          <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">D. Package preference</p>
          <div>
            <FieldLabel htmlFor="packagePreference" optional>Preferred package</FieldLabel>
            <select id="packagePreference" name="packagePreference" className={selectClass} value={input.packagePreference} onChange={(e) => setField("packagePreference", e.target.value as ProjectInquiryInput["packagePreference"])}>
              {packageOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <p className="mt-2 text-body-sm text-muted-foreground">All listed packages have a minimum three-month commitment. Final scope and pricing may vary for additional requirements.</p>
          </div>
        </div>

        <div className="space-y-5 border-t border-border-strong pt-8">
          <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">E. Budget</p>
          <div>
            <FieldLabel htmlFor="budget" optional>Monthly budget range</FieldLabel>
            <select id="budget" name="budget" className={selectClass} value={input.budget} onChange={(e) => setField("budget", e.target.value as ProjectInquiryInput["budget"])}>
              {budgetOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <p className="mt-2 text-body-sm text-muted-foreground">Your budget helps us understand the appropriate scope. It does not automatically determine your final package.</p>
          </div>
        </div>

        <div className="space-y-5 border-t border-border-strong pt-8">
          <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">F. Project details</p>
          <div>
            <FieldLabel htmlFor="goals" required>What are you trying to achieve?</FieldLabel>
            <textarea id="goals" name="goals" required rows={5} className={inputClass} value={input.goals} onChange={(e) => setField("goals", e.target.value)} placeholder="What are your current challenges? What would you like your personal brand to achieve over the next few months?" aria-invalid={!!errors.goals} aria-describedby={errors.goals ? "goals-error" : undefined} />
            <ErrorText id="goals-error" message={errors.goals} />
          </div>
          <div>
            <FieldLabel htmlFor="notes" optional>Anything else we should know?</FieldLabel>
            <textarea id="notes" name="notes" rows={4} className={inputClass} value={input.notes} onChange={(e) => setField("notes", e.target.value)} placeholder="Timeline, existing content, platforms, or any specific context." />
          </div>
        </div>

        <div className="space-y-5 border-t border-border-strong pt-8">
          <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">G. Consent</p>
          <div>
            <label className="flex min-h-11 items-start gap-3 text-body-sm text-foreground">
              <input type="checkbox" className="mt-1 size-4 accent-[var(--amethyst)]" checked={input.consent} onChange={(e) => setField("consent", e.target.checked)} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} required />
              <span>I agree that ProfGy may contact me regarding this project inquiry. <span className="text-amethyst">*</span></span>
            </label>
            <ErrorText id="consent-error" message={errors.consent} />
          </div>
        </div>

        {status === "error" && submitMessage ? (
          <div className="border border-error/30 bg-error-soft px-4 py-4 text-body-sm text-error" role="alert">
            {submitMessage}
          </div>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-border-strong pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body-sm text-muted-foreground">Required fields are marked with <span className="text-amethyst">*</span>.</p>
          <button type="submit" disabled={status === "submitting"} className="inline-flex min-h-12 items-center justify-center rounded-pill bg-primary px-6 text-button font-semibold text-primary-foreground shadow-subtle transition-ui-fast hover:bg-primary-hover disabled:pointer-events-none disabled:opacity-60">
            {status === "submitting" ? "Sending inquiry..." : "Send Project Inquiry"}
          </button>
        </div>
      </form>
    </section>
  );
}

export function ProjectInquiryForm() {
  return (
    <Suspense fallback={<div className="py-12 lg:py-16 lg:pl-10 xl:pl-14 text-body-sm text-muted-foreground">Loading inquiry form…</div>}>
      <ProjectInquiryFormInner />
    </Suspense>
  );
}
