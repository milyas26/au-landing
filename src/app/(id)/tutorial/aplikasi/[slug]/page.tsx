import { AppView } from "@/components/tutorial/pages/app";

export { generateMetadata, generateStaticParams } from "@/components/tutorial/pages/app";
export const dynamicParams = false;

export default async function AppPage({ params }: { params: Promise<{ slug: string }> }) {
  return <AppView slug={(await params).slug} lang="id" />;
}
