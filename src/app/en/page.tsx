import { HomePage, homeMetadata } from "@/components/home-page";

export const metadata = homeMetadata("en");

export default function EnglishHome() {
  return <HomePage lang="en" />;
}
