import type { ReactNode } from "react";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";

export type Device = "laptop" | "hp";

export interface TutorialStep {
  title: string;
  text: ReactNode;
  tip?: ReactNode;
  /** Screenshot in public/tutorial (without extension: .webp), taken by scripts/tutorial/screenshots.mjs. */
  shot?: string;
  /** What the screenshot shows, for screen readers. Required with shot. */
  alt?: string;
}

export interface DeviceGuide {
  /** YouTube video id, once the episode is uploaded. */
  youtube?: string;
  steps: TutorialStep[];
}

/** One lesson of the basic series: a page with a Laptop and (when it exists) an HP version. */
export interface Lesson {
  slug: string;
  title: string;
  /** The page's h1 and title tag: what people search for ("cara bikin …"). The short title stays in the sidebar. */
  heading: string;
  /** Meta description, about 150 characters, with the lesson's keywords. */
  description: string;
  /** Search phrases the lesson answers (Google id-ID autocomplete, Dec 2026). */
  keywords: string[];
  /** Opening paragraph above the steps, for both devices: answers the search in its first sentence. */
  intro: string;
  laptop: DeviceGuide;
  hp?: DeviceGuide;
}

/** One section of an app page; its id is the block type, so the editor can link to #<block-type>. */
export interface AppSection {
  id: string;
  title: string;
  steps: TutorialStep[];
}

/** One tutorial of the app series. Without sections it is listed as "Segera hadir". */
export interface AppTutorial {
  slug: string;
  name: string;
  icons: AppIconId[];
  group: string;
  /** Block types the page covers (anchors on the page). */
  blocks: string[];
  summary?: string;
  /*
   * SEO, filled app by app (like the basic series): the page's h1 and title tag, the meta description
   * (about 150 characters), the searches it answers, and the opening paragraph. Without them the page
   * falls back to "Cara bikin fake chat <name>: semua fiturnya" and the summary.
   */
  heading?: string;
  description?: string;
  keywords?: string[];
  intro?: string;
  youtube?: string;
  sections?: AppSection[];
  /** Questions people ask about this app, shown at the end and given to Google as FAQPage data. */
  faq?: { q: string; a: string }[];
}
