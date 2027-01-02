import { UnitSebelahDemo } from "@/components/demo/unit-sebelah";
import { HomePage, homeMetadata } from "@/components/home-page";

export const metadata = homeMetadata("id");

export default function Home() {
  return <HomePage lang="id" demo={<UnitSebelahDemo />} />;
}
