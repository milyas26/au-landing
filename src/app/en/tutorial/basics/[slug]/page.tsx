import { notFound } from "next/navigation";
import { lessonMetadata, LessonView } from "@/components/tutorial/pages/lesson";
import { englishTutorialParams, tutorialSourceSlug } from "@/content/tutorial";

export const generateStaticParams = () => englishTutorialParams("basics");
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

async function sourceSlug(params: Props["params"]) {
  const slug = tutorialSourceSlug("basics", (await params).slug);
  if (!slug) notFound();
  return slug;
}

export async function generateMetadata({ params }: Props) {
  return lessonMetadata({ params: Promise.resolve({ slug: await sourceSlug(params) }) }, "en");
}

export default async function LessonPage({ params }: Props) {
  return <LessonView slug={await sourceSlug(params)} lang="en" />;
}
