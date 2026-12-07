import segmentsData from "@/content/segments.json";

export const TITLE = "DGTRA: Your One-Stop Digital BIM Partner";
export const DESCRIPTION =
  "Digital transformation from strategy to delivery for leaders in the AECO and manufacturing industries.";

/** One narrated clip of the walkthrough, shown over one slide. */
export type Segment = {
  segmentId: string;
  /** Zero-based index of the slide shown while this clip plays. */
  frameIndex: number;
  /** Path relative to /media, e.g. "audio/001.mp3". */
  audioFile: string;
  captionFile: string;
  text: string;
  durationMs: number;
};

export const segments: Segment[] = segmentsData;

export const SLIDE_COUNT = 13;

/** Every slide is 16:9; 1920x1080 is the largest source size. */
export const SLIDE_WIDTH = 1920;
export const SLIDE_HEIGHT = 1080;

const pad3 = (n: number) => String(n).padStart(3, "0");

/** Public URL of a slide image, from its zero-based index. */
export const slideSrc = (frameIndex: number) => `/media/slides/${pad3(frameIndex + 1)}.png`;

export const audioSrc = (segment: Segment) => `/media/${segment.audioFile}`;

export const captionSrc = (segment: Segment) => `/media/${segment.captionFile}`;

/** Total narration length, rounded up to whole minutes. */
export const walkthroughMinutes = Math.ceil(
  segments.reduce((sum, s) => sum + s.durationMs, 0) / 60000,
);

/** Narration grouped by slide, in walkthrough order, for the transcript. */
export const transcriptBySlide: { slide: number; paragraphs: string[] }[] = Array.from(
  { length: SLIDE_COUNT },
  (_, i) => ({
    slide: i + 1,
    paragraphs: segments.filter((s) => s.frameIndex === i).map((s) => s.text),
  }),
);
