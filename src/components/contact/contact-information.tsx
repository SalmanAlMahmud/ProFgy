export function ContactInformation() {
  return (
    <aside aria-labelledby="contact-info-heading" className="py-12 lg:border-r lg:border-border-strong/70 lg:py-16 lg:pr-10 xl:pr-14">
      <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
        Contact
      </p>
      <h2 id="contact-info-heading" className="mt-5 max-w-md text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
        Prefer a direct conversation?
      </h2>
      <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
        Reach out through your preferred channel, or use the project inquiry form to tell us more about your goals.
      </p>

      <div className="mt-8 border border-border-strong bg-pale-lavender/45 p-6 sm:p-7">
        <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">Project inquiry form</p>
        <p className="mt-3 text-body-sm text-muted-foreground">
          The inquiry form is the best next step right now. It helps us understand your goals, market, service needs, and the right scope before a conversation.
        </p>
      </div>

      <div className="mt-8 space-y-5 border-t border-border-strong pt-6">
        <div>
          <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">What to include</p>
          <ul className="mt-4 grid gap-3 text-body-sm text-muted-foreground">
            {[
              "Your role and the brand you are building",
              "The services or support you need",
              "Your market, goals, and timeline context",
              "Any package or budget range you have in mind",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-amethyst" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-body-sm text-muted-foreground">
          Direct contact channels will appear here when they are officially configured.
        </p>
      </div>
    </aside>
  );
}
