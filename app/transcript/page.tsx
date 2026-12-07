import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TITLE, slideSrc, transcriptBySlide } from "@/lib/content";

export const metadata: Metadata = { title: "Transcript" };

export default function TranscriptPage() {
  return (
    <main className="doc">
      <header className="doc-header">
        <Link href="/" className="back-link">
          ← Home
        </Link>
        <h1>Transcript</h1>
        <p>{TITLE}</p>
      </header>

      <ol className="transcript">
        {transcriptBySlide.map(({ slide, paragraphs }) => (
          <li key={slide} id={`slide-${slide}`}>
            <Link href={`/deck?slide=${slide}`} className="thumb" aria-label={`Open slide ${slide} in the deck`}>
              <Image
                src={slideSrc(slide - 1)}
                alt=""
                width={1920}
                height={1080}
                sizes="(max-width: 640px) 100vw, 240px"
              />
            </Link>
            <div>
              <h2>Slide {slide}</h2>
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
