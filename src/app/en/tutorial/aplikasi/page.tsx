import { metadata as indonesian, AppSeriesPage } from "@/components/tutorial/pages/app-series";
import { englishCopy } from "@/lib/tutorial-seo";

export const metadata = englishCopy(indonesian);

export default function AppSeries() {
  return <AppSeriesPage lang="en" />;
}
