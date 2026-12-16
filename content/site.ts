/**
 * Single source of truth for landing-page copy, links and data.
 *
 * Every claim here comes from Mansa's own published material (fetched Dec 2026):
 *   - https://mymansa.ai            (homepage)
 *   - https://mymansa.ai/{ai,agent,translate,transcribe,tts,interpret,pricing}
 *   - https://mymansa.ai/resources/use-cases
 *   - https://platform.mymansa.ai/docs
 * Do not add metrics, logos or testimonials that aren't sourced.
 */

/** Production origin. Switch to "" once this page is served from mymansa.ai itself. */
export const SITE = "https://mymansa.ai";
export const APP = "https://chat.mymansa.ai";
export const DOCS = "https://platform.mymansa.ai/docs";
export const CONTACT_EMAIL = "info@africanlanguageslab.com";

export const links = {
  signUp: `${APP}/sign-up`,
  logIn: `${APP}/welcome`,
  docs: DOCS,
  contact: `mailto:${CONTACT_EMAIL}`,
  pricing: `${SITE}/pricing`,
  useCases: `${SITE}/resources/use-cases`,
  lab: "https://africanlanguageslab.com",
} as const;

export type NavLink = { label: string; href: string };

export const primaryNav: NavLink[] = [
  { label: "Products", href: "#products" },
  { label: "Languages", href: "#languages" },
  { label: "Agent", href: "#agent" },
  { label: "Developers", href: "#developers" },
  { label: "Pricing", href: links.pricing },
];

export const hero = {
  eyebrow: "Mansa · by African Languages Lab",
  title: "The AI built for Africa.",
  lede: "Chat, agents, translation, transcription and speech in 74+ African languages and accents, all in one place.",
  primary: { label: "Try Mansa free", href: links.signUp },
  secondary: { label: "Explore the API", href: links.docs },
  /** Real screenshot of Mansa AI (source: mymansa.ai/assets/ai-section-ui.webp). */
  screenshot: {
    src: "/product/chat-ui.webp",
    width: 394,
    height: 795,
    alt: "Mansa AI chat on a phone. Asked how to say “good morning” in Hausa, Mansa answers “barka da safiya”.",
  },
};

export type IconName =
  | "chat"
  | "agent"
  | "translate"
  | "transcribe"
  | "speech"
  | "interpret";

export type Product = {
  name: string;
  icon: IconName;
  summary: string;
  href: string;
};

export const products: Product[] = [
  {
    name: "Mansa AI",
    icon: "chat",
    summary:
      "An everyday thinking partner for learning, writing, brainstorming, coding and problem-solving.",
    href: `${SITE}/ai`,
  },
  {
    name: "Mansa Agent",
    icon: "agent",
    summary:
      "Researches, automates, organizes and acts on your behalf, with memory, across the tools you already use.",
    href: `${SITE}/agent`,
  },
  {
    name: "Translate",
    icon: "translate",
    summary:
      "Contextualized machine translation that preserves meaning, intent and cultural context, not word-for-word output.",
    href: `${SITE}/translate`,
  },
  {
    name: "Transcribe",
    icon: "transcribe",
    summary:
      "Speech recognition that turns spoken language, or uploaded audio, into clear, readable text.",
    href: `${SITE}/transcribe`,
  },
  {
    name: "Text-to-Speech",
    icon: "speech",
    summary:
      "Natural, production-grade speech that keeps African accents and dialects intact.",
    href: `${SITE}/tts`,
  },
  {
    name: "Interpret",
    icon: "interpret",
    summary:
      "Two people, two languages. Mansa listens in one and speaks back in the other, in real time.",
    href: `${SITE}/interpret`,
  },
];

export const why = {
  eyebrow: "Why Mansa",
  title: "AI that understands Africa, not just its words.",
  body: "Most AI is built around a handful of the world's languages. Mansa is built by African Languages Lab around African languages, dialects and cultural context, so it feels local wherever you use it.",
  principles: [
    {
      title: "Built for Africa",
      body: "Trained on African language data gathered through research and community collaboration.",
    },
    {
      title: "Cultural understanding",
      body: "Understands culture, intent and nuance, not just vocabulary.",
    },
    {
      title: "People in the loop",
      body: "Translations are continuously improved by native speakers and expert linguists.",
    },
    {
      title: "Always learning",
      body: "Language support, speech models and research keep expanding.",
    },
  ],
};

export type Stat = {
  value: string;
  label: string;
  /** True when the figure has no published source yet. Must be resolved before launch. */
  needsSource?: boolean;
};

export const stats: Stat[] = [
  { value: "74+", label: "African languages and accents" },
  // TODO(launch): "100B+" appears on mymansa.ai without a definition or source.
  { value: "100B+", label: "African language tokens", needsSource: true },
];

export type Language = {
  /** The language's name for itself. Needs native-speaker review before launch. */
  endonym: string;
  english: string;
  /** BCP 47 tag, used for `lang` so screen readers pronounce it correctly. */
  lang: string;
  dir?: "rtl";
  /** Named only for non-Latin scripts. */
  script?: string;
};

/** The 29 languages listed on mymansa.ai/ai ("Supported Languages"). */
export const languages: Language[] = [
  { endonym: "Kiswahili", english: "Swahili", lang: "sw" },
  { endonym: "Èdè Yorùbá", english: "Yoruba", lang: "yo" },
  { endonym: "አማርኛ", english: "Amharic", lang: "am", script: "Geʽez" },
  { endonym: "Hausa", english: "Hausa", lang: "ha" },
  { endonym: "isiZulu", english: "Zulu", lang: "zu" },
  { endonym: "العربية", english: "Arabic", lang: "ar", dir: "rtl", script: "Arabic" },
  { endonym: "Asụsụ Igbo", english: "Igbo", lang: "ig" },
  { endonym: "Afaan Oromoo", english: "Oromo", lang: "om" },
  { endonym: "ትግርኛ", english: "Tigrinya", lang: "ti", script: "Geʽez" },
  { endonym: "Af-Soomaali", english: "Somali", lang: "so" },
  { endonym: "Twi", english: "Twi", lang: "tw" },
  { endonym: "isiXhosa", english: "Xhosa", lang: "xh" },
  { endonym: "Ikinyarwanda", english: "Kinyarwanda", lang: "rw" },
  { endonym: "Lingála", english: "Lingala", lang: "ln" },
  { endonym: "chiShona", english: "Shona", lang: "sn" },
  { endonym: "Eʋegbe", english: "Ewe", lang: "ee" },
  { endonym: "Bamanankan", english: "Bambara", lang: "bm" },
  { endonym: "Oluganda", english: "Luganda", lang: "lg" },
  { endonym: "Chicheŵa", english: "Chichewa", lang: "ny" },
  { endonym: "Afrikaans", english: "Afrikaans", lang: "af" },
  { endonym: "Setswana", english: "Tswana", lang: "tn" },
  { endonym: "Ikirundi", english: "Kirundi", lang: "rn" },
  { endonym: "Ichibemba", english: "Bemba", lang: "bem" },
  { endonym: "Kikongo", english: "Kikongo", lang: "kg" },
  { endonym: "Sesotho", english: "Sesotho", lang: "st" },
  { endonym: "Sesotho sa Leboa", english: "Sepedi", lang: "nso" },
  { endonym: "siSwati", english: "Swati", lang: "ss" },
  { endonym: "isiNdebele", english: "Ndebele (South)", lang: "nr" },
  { endonym: "Xitsonga", english: "Tsonga", lang: "ts" },
];

export const languagesSection = {
  eyebrow: "Languages",
  title: "Speak to it the way you speak.",
  body: "Mansa works across 74+ African languages and accents, and coverage keeps growing through continuous research. These are some of the languages it understands today.",
};

export const agent = {
  eyebrow: "Mansa Agent",
  title: "An AI that thinks with you, and gets things done.",
  body: "Research, automate, organize and act on your behalf with an agent that remembers your preferences and works across your favorite tools.",
  capabilities: [
    "Persistent memory",
    "Web research",
    "Email assistant",
    "Calendar management",
    "GitHub integration",
    "Recurring automations",
    "Long-term goals",
    "Multilingual by default",
  ],
  cta: { label: "Explore Mansa Agent", href: `${SITE}/agent` },
  /** Real screenshot (source: mymansa.ai/assets/agent-section-ui-static.webp). */
  screenshot: {
    src: "/product/agent-ui.webp",
    width: 394,
    height: 807,
    alt: "Mansa Agent home screen with Google, GitHub and Email connected, and featured automations such as Inbox triage and Morning brief.",
  },
};

export type UseCase = {
  id: string;
  label: string;
  title: string;
  body: string;
  product: string;
};

/** Source: mymansa.ai homepage use-case tabs and mymansa.ai/resources/use-cases. */
export const useCases: UseCase[] = [
  {
    id: "support",
    label: "Support",
    title: "Deliver multilingual support that feels local.",
    body: "Resolve customer conversations in the languages your users speak, with local nuance and tone. Reply to an upset customer in Swahili, in the voice your brand actually uses.",
    product: "Mansa AI · Mansa Agent",
  },
  {
    id: "localization",
    label: "Localization",
    title: "Turn one tagline into five versions that don't sound translated.",
    body: "Adapt copy, scripts and captions for tone and cultural context, not just vocabulary, for every market you serve.",
    product: "Mansa Translate · Mansa AI",
  },
  {
    id: "research",
    label: "Research",
    title: "Research and intelligence, delegated.",
    body: "Run web research, pull information out of pages and PDFs, search academic resources and hand sub-tasks to sub-agents.",
    product: "Mansa Agent",
  },
  {
    id: "education",
    label: "Education",
    title: "Turn one science concept into three reading levels, in Swahili.",
    body: "Explain, tutor and check understanding in a learner's mother tongue.",
    product: "Mansa AI",
  },
  {
    id: "operations",
    label: "Operations",
    title: "Let the busywork run itself.",
    body: "Connect your accounts and Mansa Agent works across Google Docs, Sheets, Drive, Gmail and Calendar for you.",
    product: "Mansa Agent",
  },
];

export const developers = {
  eyebrow: "For developers & enterprise",
  title: "Bring African AI into your products.",
  body: "Integrate chat, translation, transcription, speech and agents through one API, with onboarding, custom rate limits and dedicated language work for organizations.",
  /** Copied verbatim from https://platform.mymansa.ai/docs */
  snippet: `curl --fail-with-body "https://api.mymansa.ai/v1/chat" \\
  -H "Authorization: Bearer $MANSA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
  "message": "What is the capital of Ghana?",
  "tools": []
}'`,
  endpoints: [
    { name: "Chat", detail: "Stateless chat with tools and streaming", href: `${DOCS}/chat` },
    { name: "Translate", detail: "Text, batch and document translation", href: `${DOCS}/translate` },
    { name: "Transcribe", detail: "Speech recognition", href: `${DOCS}/transcribe` },
    { name: "Text-to-Speech", detail: "Natural African voices", href: `${DOCS}/speech` },
    { name: "Voice agents", detail: "Spoken, real-time agents", href: `${DOCS}/voice-agents` },
    { name: "Web search & fetch", detail: "Grounded answers from the web", href: `${DOCS}/web-search` },
  ],
  primary: { label: "Read the docs", href: DOCS },
  secondary: { label: "Contact us", href: links.contact },
};

export const finalCta = {
  title: "Start thinking without language barriers.",
  primary: { label: "Try Mansa free", href: links.signUp },
  /** Source: mymansa.ai/pricing FAQ. */
  note: "Free plan available. No credit card required.",
};

export type FooterGroup = { title: string; links: (NavLink & { external?: boolean })[] };

export const footer: { tagline: string; groups: FooterGroup[]; legal: NavLink[] } = {
  tagline: "Africa's AI thinking partner, built by African Languages Lab.",
  groups: [
    {
      title: "Products",
      links: [
        { label: "Mansa AI", href: `${SITE}/ai` },
        { label: "Mansa Agent", href: `${SITE}/agent` },
        { label: "Translate", href: `${SITE}/translate` },
        { label: "Transcribe", href: `${SITE}/transcribe` },
        { label: "Text-to-Speech", href: `${SITE}/tts` },
        { label: "Interpret", href: `${SITE}/interpret` },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", href: DOCS, external: true },
        { label: "Use cases", href: links.useCases },
        { label: "Customer stories", href: `${SITE}/resources/customer-stories` },
        { label: "News", href: `${SITE}/resources/news` },
        { label: "Pricing", href: links.pricing },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "African Languages Lab", href: links.lab, external: true },
        { label: "Research", href: "https://www.africanlanguageslab.com/research", external: true },
        { label: "Careers", href: "https://www.swarmintelligencehub.ai/opportunities", external: true },
        { label: "Contact", href: links.contact },
      ],
    },
    {
      title: "Follow",
      // TODO(launch): LinkedIn and Instagram profile URLs. The live footer links to single posts.
      links: [
        { label: "X", href: "https://x.com/mymansaai", external: true },
        { label: "YouTube", href: "https://www.youtube.com/@MansaAI", external: true },
        { label: "TikTok", href: "https://www.tiktok.com/@mymansaai", external: true },
      ],
    },
  ],
  legal: [
    { label: "Privacy Policy", href: `${SITE}/privacy` },
    { label: "Terms & Conditions", href: `${SITE}/terms` },
  ],
};
