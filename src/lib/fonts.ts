import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

// Plus Jakarta Sans: drawn for Jakarta, friendly and round, fits an Indonesian writing community.
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
// Fraunces italic: the narrator's voice, for lines quoted from the story.
const serif = Fraunces({ subsets: ["latin"], style: ["italic"], variable: "--font-fraunces" });

/** Class names for <html>, shared by both root layouts (Indonesian and English). */
export const fontVariables = `${sans.variable} ${serif.variable}`;
