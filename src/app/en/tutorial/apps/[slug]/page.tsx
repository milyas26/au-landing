import { notFound } from "next/navigation";
import { appMetadata, AppView } from "@/components/tutorial/pages/app";
import { englishTutorialParams, tutorialSourceSlug } from "@/content/tutorial";

export const generateStaticParams = () => englishTutorialParams("apps");
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

async function sourceSlug(params: Props["params"]) {
  const slug = tutorialSourceSlug("apps", (await params).slug);
  if (!slug) notFound();
  return slug;
}

export async function generateMetadata({ params }: Props) {
  return appMetadata({ params: Promise.resolve({ slug: await sourceSlug(params) }) }, "en");
}

export default async function AppPage({ params }: Props) {
  return <AppView slug={await sourceSlug(params)} lang="en" />;
}
