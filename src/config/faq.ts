export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems = [
  {
    id: "what-profgy-does",
    question: "What does ProfGy do?",
    answer:
      "ProfGy helps professionals, founders, entrepreneurs, and creators build a stronger personal brand through strategy, content planning, short-form video production, creative direction, editing, and content distribution.",
  },
  {
    id: "who-its-for",
    question: "Who is ProfGy's service designed for?",
    answer:
      "Our services are designed for professionals, founders, entrepreneurs, content creators, and individuals who want to communicate their expertise, build authority, and grow their presence online.",
  },
  {
    id: "package-inclusions",
    question: "What is included in a monthly package?",
    answer:
      "Packages may include personal brand strategy, content planning, scripting, short-form video production, editing, motion graphics, content covers, captions, distribution, and performance reporting. Exact deliverables depend on the selected package and market.",
  },
  {
    id: "market-differences",
    question:
      "What is the difference between Bangladesh and International packages?",
    answer:
      "Bangladesh packages include content shooting as specified in the selected package. International packages follow a remote-production model, where clients provide their raw footage and ProfGy provides recording guidance and remote production direction.",
  },
  {
    id: "monthly-videos",
    question: "How many videos will I receive each month?",
    answer:
      "Depending on your selected package, monthly deliverables range from 8 short-form videos to 16–20 short-form videos.\n\nThe exact quantity is defined by your selected package.",
  },
  {
    id: "own-footage",
    question: "Do I need to provide my own footage?",
    answer:
      "For Bangladesh packages, shooting is included according to the selected package.\n\nFor international remote packages, clients provide their raw footage. ProfGy supports the process with recording guidance and remote production direction.",
  },
  {
    id: "minimum-commitment",
    question: "How long do I need to work with ProfGy?",
    answer:
      "Our packages have a minimum commitment of three months. This gives the strategy and content process time to develop consistency and allow performance-based optimization.",
  },
  {
    id: "paid-advertising",
    question: "Are paid advertisements included?",
    answer:
      "No. Paid advertising and media-buying budgets are not included in the monthly package prices. These can be discussed separately if required.",
  },
  {
    id: "guarantees",
    question: "Do you guarantee views, followers, or leads?",
    answer:
      "No. We do not promise fixed views, follower counts, or lead numbers. Our focus is on strategic positioning, consistent content execution, and ongoing optimization based on performance.",
  },
  {
    id: "custom-package",
    question: "Can I request a custom package?",
    answer:
      "Yes. If your requirements do not fit the listed packages, contact us with your goals and requirements. We can discuss a suitable scope and quotation.",
  },
  {
    id: "onboarding",
    question: "How does the onboarding process work?",
    answer:
      "The process begins with understanding your goals, expertise, audience, and current brand presence. From there, we establish your positioning, content direction, production requirements, and monthly workflow.",
  },
  {
    id: "special-requirements",
    question:
      "What happens if I need additional production or special requirements?",
    answer:
      "Additional production, travel, or special requirements may involve separate charges. These will be discussed and quoted separately based on the scope.",
  },
] satisfies readonly FaqItem[];
