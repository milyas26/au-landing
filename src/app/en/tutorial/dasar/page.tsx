import { metadata as indonesian, BasicSeriesPage } from "@/components/tutorial/pages/basic-series";
import { englishCopy } from "@/lib/tutorial-seo";

export const metadata = englishCopy(indonesian);

export default function BasicSeries() {
  return <BasicSeriesPage lang="en" />;
}
