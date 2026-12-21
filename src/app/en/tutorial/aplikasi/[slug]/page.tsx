import { generateMetadata as indonesian, AppView } from "@/components/tutorial/pages/app";
import { englishCopy } from "@/lib/tutorial-seo";

export { generateStaticParams } from "@/components/tutorial/pages/app";
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props) {
  return englishCopy(await indonesian(props));
}

export default async function AppPage({ params }: Props) {
  return <AppView slug={(await params).slug} lang="en" />;
}
