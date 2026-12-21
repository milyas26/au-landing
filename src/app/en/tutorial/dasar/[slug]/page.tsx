import { generateMetadata as indonesian, LessonView } from "@/components/tutorial/pages/lesson";
import { englishCopy } from "@/lib/tutorial-seo";

export { generateStaticParams } from "@/components/tutorial/pages/lesson";
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props) {
  return englishCopy(await indonesian(props));
}

export default async function LessonPage({ params }: Props) {
  return <LessonView slug={(await params).slug} lang="en" />;
}
