import { HomePage, homeMetadata } from "@/components/home-page";

export const metadata = homeMetadata("id");

export default function Home() {
  return <HomePage lang="id" />;
}
