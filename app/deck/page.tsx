import type { Metadata } from "next";
import DeckPlayer from "@/components/DeckPlayer";

export const metadata: Metadata = { title: "Click-through deck" };

export default function DeckPage() {
  return <DeckPlayer />;
}
