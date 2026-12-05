export type ProcessStage = {
  number: string;
  id: string;
  name: string;
  headline: string;
  explanation: string;
  activities: readonly string[];
  output: string;
  note?: string;
};

export const processStages: readonly ProcessStage[] = [
  {
    number: "01",
    id: "discover",
    name: "Discover",
    headline: "Understand what makes you worth knowing.",
    explanation:
      "We begin by understanding who you are, what you know, what you stand for, and where you want your personal brand to go.",
    activities: [
      "Understand professional background and expertise",
      "Identify personal brand objectives",
      "Explore current online presence",
      "Understand audience and communication goals",
      "Identify strengths, interests, and opportunities",
    ],
    output: "A clear understanding of your expertise, objectives, and starting point.",
  },
  {
    number: "02",
    id: "position",
    name: "Position",
    headline: "Define what you should be known for.",
    explanation:
      "Strong positioning gives your personal brand a recognizable identity. We establish the message, audience, and differentiation that guide how your expertise is communicated.",
    activities: [
      "Define target audience",
      "Identify differentiation",
      "Establish brand positioning",
      "Clarify messaging direction",
      "Define the desired perception",
    ],
    output: "A focused personal brand position and communication direction.",
  },
  {
    number: "03",
    id: "strategize",
    name: "Strategize",
    headline: "Turn positioning into a content direction.",
    explanation:
      "We translate your brand position into a structured content strategy that connects your expertise with the interests and needs of your audience.",
    activities: [
      "Define content pillars",
      "Identify relevant topics",
      "Develop content formats",
      "Plan platform-specific content",
      "Build the monthly content direction",
    ],
    output: "A structured content strategy and planning framework.",
  },
  {
    number: "04",
    id: "create",
    name: "Create",
    headline: "Turn ideas into compelling content.",
    explanation:
      "With a clear strategy in place, we develop content that communicates your ideas through purposeful storytelling and creative execution.",
    activities: [
      "Scriptwriting",
      "Hook development",
      "Storytelling",
      "Shooting guidance or production",
      "Video editing",
      "Motion graphics",
      "Covers and captions according to package scope",
    ],
    output: "Polished, strategically aligned content ready for distribution.",
    note: "Bangladesh packages include shooting according to the selected package. International clients provide raw footage and receive remote recording guidance and production direction.",
  },
  {
    number: "05",
    id: "distribute",
    name: "Distribute",
    headline: "Put your message where your audience is.",
    explanation:
      "Creating content is only part of the journey. Distribution helps your ideas appear consistently across the relevant platforms.",
    activities: [
      "Platform selection",
      "Content distribution according to package scope",
      "Platform-specific formatting",
      "Publishing coordination where included",
      "Consistent brand presentation",
    ],
    output: "An organized multi-platform content presence.",
    note: "Not every platform or publishing activity is included in every package.",
  },
  {
    number: "06",
    id: "engage",
    name: "Engage",
    headline: "Build meaningful connections around your expertise.",
    explanation:
      "A personal brand becomes more meaningful when communication develops into genuine audience interaction.",
    activities: [
      "Engagement strategy",
      "Audience interaction direction",
      "Community-building recommendations",
      "Lead-generation strategy where included",
      "Communication refinement",
    ],
    output: "A more intentional approach to audience relationships and engagement.",
    note: "ProfGy does not guarantee or personally manage every audience interaction; engagement support depends on the selected package scope.",
  },
  {
    number: "07",
    id: "optimize",
    name: "Optimize",
    headline: "Learn, refine, and improve continuously.",
    explanation:
      "Personal branding is not a one-time activity. We review available performance insights and use them to refine content direction and strategic decisions.",
    activities: [
      "Review performance data",
      "Identify content patterns",
      "Evaluate content effectiveness",
      "Refine future topics and formats",
      "Adjust strategy based on available insights",
    ],
    output: "An evolving content strategy informed by performance.",
    note: "Optimization is based on available insights and does not guarantee specific growth or performance outcomes.",
  },
];
