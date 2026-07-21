import type { ProjectSlug } from "./projects";

export interface CaseImageSlot {
  /** Shown in the placeholder frame's caption; keep when swapping in real imagery. */
  caption: string;
}

/**
 * Long-form case-study copy, one entry per project slug. All text here is
 * editable placeholder copy — replace with the real story per project.
 */
export interface CaseStudy {
  /** One-sentence deck under the hero title; also the page's meta description. */
  summary: string;
  year: string;
  role: string;
  tools: string[];
  /** Paragraphs for the Overview section. */
  overview: string[];
  /** Paragraphs for the Approach section. */
  approach: string[];
  /** Rendered as placeholder figures: [0] after Overview, the rest after Approach. */
  imageSlots: CaseImageSlot[];
}

export const caseStudies: Record<ProjectSlug, CaseStudy> = {
  "gig-finder": {
    summary:
      "A mobile experience that helps independent musicians discover and book local gigs — with motion doing the wayfinding.",
    year: "2024",
    role: "UX/UI & Motion Designer",
    tools: ["Figma", "After Effects", "Lottie"],
    overview: [
      "Gig Finder began with a simple question: why does finding a stage still feel like cold-calling? Independent musicians spend more time chasing venues than making music, so the product reframes the search as discovery — venues appear as signals on a map of the night, each carrying its own availability and vibe.",
      "The interface stays quiet until it matters. Cards, filters and confirmations are stripped to essentials so the artwork and venue photography carry the atmosphere.",
    ],
    approach: [
      "Research started with interviews with working musicians about how gigs actually get booked — the spreadsheets, the DMs, the ghosting. Those pain points became the flow map: discover, shortlist, request, confirm.",
      "Motion carries the hierarchy. Cards rise with the same easing the map uses to settle, and every transition points toward the next action, so the app teaches itself without a single tooltip.",
    ],
    imageSlots: [
      { caption: "Discovery flow — map and list states" },
      { caption: "Booking confirmation motion study" },
      { caption: "Component system and motion tokens" },
    ],
  },
  "saas-dashboard": {
    summary:
      "An analytics dashboard redesigned around calm data — dense where it must be, silent everywhere else.",
    year: "2024",
    role: "UI & Interaction Designer",
    tools: ["Figma", "Principle", "React"],
    overview: [
      "The client's dashboard had grown a widget at a time until every screen shouted. The redesign starts from the questions users actually ask each morning and gives each one a single, glanceable answer.",
      "A strict typographic scale and a two-tone palette let the data provide the color. Charts share one visual grammar, so learning one view means learning them all.",
    ],
    approach: [
      "We audited every existing widget, scored it against real usage data, and cut half. What remained was regrouped into three altitudes: monitor, investigate, act.",
      "Interaction design focused on continuity — drilling into a metric expands it in place rather than navigating away, so context is never lost and the back button is never a mystery.",
    ],
    imageSlots: [
      { caption: "Morning-view hierarchy — monitor altitude" },
      { caption: "In-place drill-down interaction" },
      { caption: "Chart grammar and state system" },
    ],
  },
  "brand-motion-film": {
    summary:
      "A launch film where typography, texture and sound move as one instrument.",
    year: "2023",
    role: "Motion & Sound Designer",
    tools: ["After Effects", "Cinema 4D", "Ableton Live"],
    overview: [
      "For the brand's relaunch, the film had to say in forty-five seconds what the deck said in forty slides. The answer was rhythm: every cut, rise and reveal lands on the score, so the argument is felt before it is read.",
      "Type is the only actor. Words assemble, strain and resolve against grain and light, letting the voice of the brand literally take shape.",
    ],
    approach: [
      "The score came first. A sparse pulse set the film's grid, and boards were drawn directly onto the waveform so picture and sound were never negotiated apart.",
      "In production, each typographic scene was built as a reusable rig — weight, tracking and blur driven by the same curves as the audio envelope, keeping forty-five seconds of motion coherent to the frame.",
    ],
    imageSlots: [
      { caption: "Boards drawn on the waveform" },
      { caption: "Typographic rig — tension and release" },
      { caption: "Final frames — grain and light passes" },
    ],
  },
  "finance-app": {
    summary:
      "A personal finance app that makes money feel legible — motion as reassurance, not decoration.",
    year: "2023",
    role: "UX Designer & UI Motion",
    tools: ["Figma", "ProtoPie", "Lottie"],
    overview: [
      "Money apps usually oscillate between spreadsheet and casino. This one aims for the tone of a good bank teller: clear, unhurried, on your side. Balances, budgets and upcoming bills read as one continuous story rather than three competing tabs.",
      "Every number the user sees can be traced with one tap to the transactions behind it — legibility as a feature, not a settings toggle.",
    ],
    approach: [
      "The UX work centered on a timeline model: past spending, present balance and future commitments on one scrollable axis. Testing showed people stopped 'checking the app' and started 'reading the week'.",
      "Motion is used where trust is won or lost — amounts count rather than jump, transfers visibly travel between accounts, and destructive actions physically resist, buying a beat of reconsideration.",
    ],
    imageSlots: [
      { caption: "Timeline model — one axis for money" },
      { caption: "Transfer motion — value visibly travels" },
      { caption: "Trace-a-number interaction" },
    ],
  },
  "personal-project": {
    summary:
      "An ongoing visual and motion exploration — the sketchbook where this site's lunar language was found.",
    year: "2023 — ongoing",
    role: "Visual Design & Motion Exploration",
    tools: ["After Effects", "Blender", "p5.js"],
    overview: [
      "Not every study needs a client. This is the open-ended series where ideas are tested without a brief: orbital compositions, typographic instruments, and the slow choreography that eventually became this observatory.",
      "Some studies stay ten-second loops; others graduate into client work. The series exists to keep the hand moving and the taste honest.",
    ],
    approach: [
      "Each exploration starts from a single constraint — one easing curve, one light source, one typeface — and pushes it until it breaks. The constraint is the brief.",
      "Everything is archived with its parameters, so any study can be reopened, remixed, or handed to a real project as a proven ingredient.",
    ],
    imageSlots: [
      { caption: "Orbital composition studies" },
      { caption: "Typographic instrument loops" },
      { caption: "From sketch to system — the moon language" },
    ],
  },
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return (caseStudies as Record<string, CaseStudy>)[slug];
}
