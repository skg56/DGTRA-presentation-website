import type { Metadata } from "next";
import WalkthroughPlayer from "@/components/WalkthroughPlayer";

export const metadata: Metadata = { title: "Narrated walkthrough" };

export default function WalkthroughPage() {
  return <WalkthroughPlayer />;
}
