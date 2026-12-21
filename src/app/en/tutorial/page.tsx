import { metadata as indonesian, TutorialHubPage } from "@/components/tutorial/pages/hub";
import { englishCopy } from "@/lib/tutorial-seo";

/* English site's copy of /tutorial: same Indonesian text for now, English header and footer. */
export const metadata = englishCopy(indonesian);

export default function TutorialHub() {
  return <TutorialHubPage lang="en" />;
}
