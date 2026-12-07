import Image from "next/image";
import Link from "next/link";
import { PlayIcon, SlidesIcon } from "@/components/icons";
import { DESCRIPTION, SLIDE_COUNT, segments, slideSrc, walkthroughMinutes } from "@/lib/content";

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <Link href="/walkthrough" className="hero-media" aria-label="Start the narrated walkthrough">
          <Image
            src={slideSrc(0)}
            alt=""
            fill
            preload
            sizes="(max-width: 820px) 100vw, 620px"
            quality={85}
          />
          <span className="hero-play" aria-hidden="true">
            <PlayIcon />
          </span>
        </Link>

        <div>
          <p className="eyebrow">DGTRA</p>
          <h1>Your One-Stop Digital BIM Partner</h1>
          <p className="lede">{DESCRIPTION}</p>

          <div className="choices">
            <Link href="/walkthrough" className="choice primary">
              <span className="choice-icon">
                <PlayIcon />
              </span>
              <span>
                <strong>Narrated walkthrough</strong>
                <small>
                  Audio narration · {segments.length} parts · about {walkthroughMinutes} min
                </small>
              </span>
            </Link>
            <Link href="/deck" className="choice">
              <span className="choice-icon">
                <SlidesIcon />
              </span>
              <span>
                <strong>Click-through deck</strong>
                <small>{SLIDE_COUNT} slides · at your own pace</small>
              </span>
            </Link>
          </div>

          <Link href="/transcript" className="text-link">
            Read the full transcript →
          </Link>
        </div>
      </section>
    </main>
  );
}
