import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Design System Preview — ProfGy",
  robots: {
    index: false,
    follow: false,
  },
};

const brandColors = [
  {
    name: "Deep Amethyst",
    hex: "#24103D",
    className: "bg-deep-amethyst",
  },
  {
    name: "Royal Purple",
    hex: "#4B1E7A",
    className: "bg-royal-purple",
  },
  {
    name: "Amethyst",
    hex: "#7038A5",
    className: "bg-amethyst",
  },
  {
    name: "Bright Purple",
    hex: "#A56DE2",
    className: "bg-bright-purple",
  },
  {
    name: "Soft Lavender",
    hex: "#D6B6F5",
    className: "bg-soft-lavender",
  },
  {
    name: "Pale Lavender",
    hex: "#F3E8FF",
    className: "bg-pale-lavender",
  },
];

const semanticColors = [
  {
    name: "Primary",
    usage: "Primary actions",
    className: "bg-primary text-primary-foreground",
  },
  {
    name: "Secondary",
    usage: "Soft actions",
    className: "bg-secondary text-secondary-foreground",
  },
  {
    name: "Background",
    usage: "Page canvas",
    className: "bg-background text-foreground",
  },
  {
    name: "Muted",
    usage: "Section surfaces",
    className: "bg-surface-muted text-foreground",
  },
  {
    name: "Dark surface",
    usage: "Editorial sections",
    className: "bg-surface-dark text-surface-dark-foreground",
  },
  {
    name: "Success",
    usage: "Positive feedback",
    className: "bg-success-soft text-success",
  },
  {
    name: "Warning",
    usage: "Attention needed",
    className: "bg-warning-soft text-warning",
  },
  {
    name: "Error",
    usage: "Critical feedback",
    className: "bg-error-soft text-error",
  },
];

function TypeSpecimen({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-stack-xs border-b border-border pb-6 last:border-0 last:pb-0">
      <p className="text-label font-semibold uppercase text-muted-foreground">
        {label}
      </p>
      <p className={cn("text-foreground", className)}>{children}</p>
    </div>
  );
}

export default function DesignSystemPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main className="min-h-dvh bg-background">
      <Section background="lavender" spacing="lg">
        <Container className="flex flex-col gap-stack-lg">
          <Badge variant="primary">Development preview / Part 02</Badge>
          <div className="flex flex-col gap-stack-md">
            <h1 className="max-w-4xl font-heading text-display text-deep-amethyst">
              ProfGy Design System
            </h1>
            <p className="max-w-prose text-body-lg text-royal-purple">
              A controlled amethyst design foundation for a bold, editorial
              personal branding agency. This route is for internal visual
              checks only.
            </p>
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container className="flex flex-col gap-grid-lg">
          <SectionHeading
            eyebrow="01 / Color"
            heading="Amethyst foundation"
            description="Six brand colors anchor the identity. Deep Amethyst and Royal Purple carry authority, while the lighter lavenders create breathing room."
          />
          <div className="grid gap-grid-md sm:grid-cols-2 lg:grid-cols-3">
            {brandColors.map((color) => (
              <Card key={color.name} padding="sm">
                <div className="flex flex-col gap-stack-sm">
                  <div
                    className={cn(
                      "h-28 rounded-lg border border-border",
                      color.className,
                    )}
                  />
                  <div className="flex flex-col gap-1">
                    <p className="font-heading text-h4 text-foreground">
                      {color.name}
                    </p>
                    <p className="font-mono text-body-sm text-muted-foreground">
                      {color.hex}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section background="muted" spacing="md">
        <Container className="flex flex-col gap-grid-lg">
          <SectionHeading
            eyebrow="02 / Semantics"
            heading="Purpose over decoration"
            description="Semantic tokens keep the interface consistent as the website grows, including action states, surfaces, and feedback colors."
          />
          <div className="grid gap-grid-sm sm:grid-cols-2 lg:grid-cols-4">
            {semanticColors.map((color) => (
              <div
                key={color.name}
                className={cn(
                  "flex min-h-28 flex-col justify-between rounded-lg border border-border p-4",
                  color.className,
                )}
              >
                <p className="text-label font-semibold uppercase">
                  {color.name}
                </p>
                <p className="text-body-sm">{color.usage}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container className="flex flex-col gap-grid-lg">
          <SectionHeading
            eyebrow="03 / Typography"
            heading="Bold headlines, readable substance"
            description="Space Grotesk gives the brand its confident editorial voice. Inter keeps longer copy clear and calm."
          />
          <Card padding="lg" className="flex flex-col gap-stack-lg">
            <TypeSpecimen label="Display" className="font-heading text-display">
              Create influence.
            </TypeSpecimen>
            <TypeSpecimen label="Heading 1" className="font-heading text-h1">
              Build your brand.
            </TypeSpecimen>
            <TypeSpecimen label="Heading 2" className="font-heading text-h2">
              Own your voice.
            </TypeSpecimen>
            <TypeSpecimen label="Heading 3" className="font-heading text-h3">
              Expertise becomes authority.
            </TypeSpecimen>
            <TypeSpecimen label="Heading 4" className="font-heading text-h4">
              Strategy with a point of view.
            </TypeSpecimen>
            <TypeSpecimen label="Body large" className="text-body-lg">
              Premium personal branding turns experience into a clear,
              recognisable presence.
            </TypeSpecimen>
            <TypeSpecimen label="Body regular" className="text-body">
              Every decision should support trust, clarity, and momentum across
              the brand experience.
            </TypeSpecimen>
            <TypeSpecimen label="Body small" className="text-body-sm">
              Supporting details stay quiet, useful, and easy to scan.
            </TypeSpecimen>
            <TypeSpecimen
              label="Label"
              className="text-label font-semibold uppercase"
            >
              Strategic direction
            </TypeSpecimen>
            <TypeSpecimen
              label="Button"
              className="text-button font-semibold"
            >
              Start the conversation
            </TypeSpecimen>
          </Card>
        </Container>
      </Section>

      <Section background="muted" spacing="md">
        <Container className="flex flex-col gap-grid-lg">
          <SectionHeading
            eyebrow="04 / Actions"
            heading="Buttons with hierarchy"
            description="Four variants and three sizes provide clear action priority without visual noise."
          />
          <div className="grid gap-grid-md lg:grid-cols-2">
            <Card padding="lg" className="flex flex-col gap-stack-lg">
              <div className="flex flex-col gap-stack-xs">
                <h3 className="font-heading text-h3 text-foreground">
                  Variants
                </h3>
                <p className="text-body-sm text-muted-foreground">
                  Primary leads. Secondary supports. Outline and ghost recede.
                </p>
              </div>
              <div className="flex flex-wrap gap-stack-sm">
                <Button>Primary action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button disabled>Disabled</Button>
              </div>
            </Card>

            <Card padding="lg" className="flex flex-col gap-stack-lg">
              <div className="flex flex-col gap-stack-xs">
                <h3 className="font-heading text-h3 text-foreground">Sizes</h3>
                <p className="text-body-sm text-muted-foreground">
                  Icons are optional and remain decorative for assistive
                  technology.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-stack-sm">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button rightIcon={<ArrowRight />}>With icon</Button>
                <Button
                  variant="secondary"
                  leftIcon={<Sparkles />}
                  rightIcon={<ArrowRight />}
                >
                  Both icons
                </Button>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container className="flex flex-col gap-grid-lg">
          <SectionHeading
            eyebrow="05 / Labels"
            heading="Badges for context"
            description="Badges use small, high-contrast labels for categories, states, and supporting metadata."
          />
          <Card padding="lg">
            <div className="flex flex-wrap items-center gap-stack-sm">
              <Badge>Neutral</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
            </div>
          </Card>
        </Container>
      </Section>

      <Section background="muted" spacing="md">
        <Container className="flex flex-col gap-grid-lg">
          <SectionHeading
            eyebrow="06 / Layout"
            heading="Space creates confidence"
            description="Containers and section spacing keep layouts composed across desktop, tablet, and mobile."
          />
          <div className="flex flex-col gap-grid-md">
            <Section
              spacing="sm"
              background="lavender"
              className="rounded-xl border border-border"
            >
              <Container className="flex flex-col gap-stack-xs">
                <Badge variant="outline" className="w-fit">
                  Section / sm
                </Badge>
                <p className="text-body-sm text-royal-purple">
                  Compact spacing for supporting content and tighter editorial
                  moments.
                </p>
              </Container>
            </Section>
            <Section
              spacing="md"
              background="default"
              className="rounded-xl border border-border"
            >
              <Container className="flex flex-col gap-stack-xs">
                <Badge variant="outline" className="w-fit">
                  Section / md
                </Badge>
                <p className="text-body-sm text-muted-foreground">
                  The standard rhythm for most website sections.
                </p>
              </Container>
            </Section>
            <Section
              spacing="lg"
              background="dark"
              className="rounded-xl border border-white/10"
            >
              <Container className="flex flex-col gap-stack-xs">
                <Badge variant="primary" className="w-fit">
                  Section / lg
                </Badge>
                <p className="text-body-sm text-soft-lavender">
                  Generous spacing for high-impact dark editorial sections.
                </p>
              </Container>
            </Section>
          </div>
          <Card variant="outline" padding="sm">
            <div className="flex flex-col gap-stack-sm">
              <p className="text-label font-semibold uppercase text-muted-foreground">
                Container widths
              </p>
              <Container
                size="narrow"
                className="rounded-md border border-dashed border-border-strong bg-surface-muted py-3 text-center text-body-sm text-foreground"
              >
                Narrow container
              </Container>
              <Container
                size="default"
                className="rounded-md border border-dashed border-border-strong bg-surface-muted py-3 text-center text-body-sm text-foreground"
              >
                Default content container
              </Container>
              <Container
                size="wide"
                className="rounded-md border border-dashed border-border-strong bg-surface-muted py-3 text-center text-body-sm text-foreground"
              >
                Wide container
              </Container>
            </div>
          </Card>
        </Container>
      </Section>

      <Section spacing="md">
        <Container className="flex flex-col gap-grid-lg">
          <SectionHeading
            eyebrow="07 / Surfaces"
            heading="Cards with measured depth"
            description="Cards remain restrained: subtle borders, controlled shadows, and only slight motion on interactive surfaces."
          />
          <div className="grid gap-grid-md md:grid-cols-2">
            <Card padding="lg" className="flex flex-col gap-stack-sm">
              <Badge variant="outline" className="w-fit">
                Default
              </Badge>
              <h3 className="font-heading text-h3 text-foreground">
                Editorial clarity
              </h3>
              <p className="text-body-sm text-muted-foreground">
                A quiet surface for structured information and supporting
                detail.
              </p>
            </Card>
            <Card
              variant="elevated"
              padding="lg"
              className="flex flex-col gap-stack-sm"
            >
              <Badge variant="outline" className="w-fit">
                Elevated
              </Badge>
              <h3 className="font-heading text-h3 text-foreground">
                Focused attention
              </h3>
              <p className="text-body-sm text-muted-foreground">
                Stronger depth for featured content without relying on heavy
                effects.
              </p>
            </Card>
            <Card
              variant="outline"
              padding="lg"
              className="flex flex-col gap-stack-sm"
            >
              <Badge variant="outline" className="w-fit">
                Outline
              </Badge>
              <h3 className="font-heading text-h3 text-foreground">
                Quiet structure
              </h3>
              <p className="text-body-sm text-muted-foreground">
                A lightweight border keeps the composition open and precise.
              </p>
            </Card>
            <Card
              variant="dark"
              padding="lg"
              interactive
              className="flex flex-col gap-stack-sm"
            >
              <Badge variant="primary" className="w-fit">
                Dark / interactive
              </Badge>
              <h3 className="font-heading text-h3 text-surface-dark-foreground">
                Premium contrast
              </h3>
              <p className="text-body-sm text-soft-lavender">
                Deep Amethyst surfaces create a confident brand moment with a
                subtle hover lift.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section background="dark" spacing="lg">
        <Container className="flex flex-col gap-grid-lg">
          <SectionHeading
            tone="dark"
            eyebrow="08 / Effects"
            heading="Gradients and depth, kept controlled"
            description="The brand gradient is reserved for moments of emphasis. Focus states and motion remain visible, keyboard-friendly, and respectful of reduced-motion preferences."
          />
          <div className="grid gap-grid-md lg:grid-cols-2">
            <div className="flex min-h-48 flex-col justify-end rounded-xl bg-brand-gradient p-card-lg shadow-accent">
              <p className="font-heading text-h3 text-primary-foreground">
                Brand gradient
              </p>
              <p className="text-body-sm text-pale-lavender">
                Deep Amethyst to Amethyst, used sparingly.
              </p>
            </div>
            <div className="flex min-h-48 flex-col justify-end rounded-xl border border-border bg-brand-soft p-card-lg shadow-subtle">
              <p className="font-heading text-h3 text-foreground">
                Soft lavender wash
              </p>
              <p className="text-body-sm text-muted-foreground">
                A quiet transition from Pale Lavender to white.
              </p>
            </div>
          </div>
          <div className="grid gap-grid-sm sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-card p-card-sm text-card-foreground shadow-subtle">
              <p className="text-label font-semibold uppercase">Subtle</p>
            </div>
            <div className="rounded-lg bg-card p-card-sm text-card-foreground shadow-elevated">
              <p className="text-label font-semibold uppercase">Elevated</p>
            </div>
            <div className="rounded-lg bg-card p-card-sm text-card-foreground shadow-accent">
              <p className="text-label font-semibold uppercase">Accent</p>
            </div>
            <div className="rounded-lg bg-card p-card-sm text-card-foreground shadow-glow">
              <p className="text-label font-semibold uppercase">Glow</p>
            </div>
          </div>
          <Card padding="lg" className="flex flex-col gap-stack-sm">
            <h3 className="font-heading text-h3 text-foreground">
              Keyboard focus
            </h3>
            <p className="text-body-sm text-muted-foreground">
              Tab through the samples to inspect the bright purple focus
              indicator.
            </p>
            <div className="flex flex-wrap items-center gap-stack-md">
              <a
                href="#focus-example"
                className="text-body-sm font-semibold text-primary underline decoration-amethyst underline-offset-4"
              >
                Focusable link
              </a>
              <Button variant="outline">Focusable button</Button>
            </div>
            <span id="focus-example" className="sr-only">
              Focus example target
            </span>
          </Card>
        </Container>
      </Section>
    </main>
  );
}
