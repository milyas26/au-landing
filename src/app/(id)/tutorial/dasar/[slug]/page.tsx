import { LessonView } from "@/components/tutorial/pages/lesson";

export { generateMetadata, generateStaticParams } from "@/components/tutorial/pages/lesson";
export const dynamicParams = false;

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  return <LessonView slug={(await params).slug} lang="id" />;
}
