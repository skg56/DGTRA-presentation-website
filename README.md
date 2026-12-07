# DGTRA: Your One-Stop Digital BIM Partner

A Next.js website for the DGTRA presentation, converted from the SCORM 1.2 package
(`dgtra-your-one-stop-digital-bim-partner-scorm.zip`). It has three views:

| Page           | What it is                                                                      |
| -------------- | ------------------------------------------------------------------------------- |
| `/walkthrough` | Narrated walkthrough: 24 audio parts that auto-advance over the 13 slides        |
| `/deck`        | Click-through deck: 13 slides at the viewer's own pace (`/deck?slide=4` links to a slide) |
| `/transcript`  | Full narration grouped by slide, with thumbnails that open the deck              |

The home page (`/`) lets visitors choose between the walkthrough and the deck.

Each player remembers where the visitor stopped (in the browser's local storage, in place
of the LMS bookmark SCORM used) and offers to resume on the next visit.

**Keyboard:** ← / → move between parts or slides. In the walkthrough, Space pauses and resumes
the narration. In the deck, Space goes forward and Home / End jump to the first or last slide.
On touch screens, swipe left or right.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

To check the production build before deploying:

```bash
npm run build
npm start
```

## Deploy to Vercel

Vercel detects Next.js automatically: no `vercel.json` and no settings to change.

### Option A: from GitHub (recommended: every push redeploys)

1. Create an empty repository on GitHub (no README or .gitignore), then push this folder:

   ```bash
   git add -A
   git commit -m "DGTRA presentation website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/<your-repo>.git
   git push -u origin main
   ```

2. Go to <https://vercel.com/new>, sign in with GitHub, and **Import** the repository.
3. Leave the defaults (Framework Preset: **Next.js**, Root Directory: `./`) and click **Deploy**.
4. After about a minute you get a live URL such as `https://<your-repo>.vercel.app`.

From then on, each push to `main` deploys to production, and each other branch or pull
request gets its own preview URL.

### Option B: from your computer with the Vercel CLI

```bash
npm install -g vercel
vercel login
vercel          # first run links the project and makes a preview deployment
vercel --prod   # publishes to production
```

### Custom domain (optional)

In the Vercel dashboard: **Project → Settings → Domains → Add**, enter the domain, then add
the DNS record Vercel shows you at your domain registrar.

## Project layout

```
app/
  layout.tsx            site title, description, social preview image
  page.tsx              home page
  walkthrough/page.tsx  narrated walkthrough
  deck/page.tsx         click-through deck
  transcript/page.tsx   transcript
  globals.css           all styles
components/
  Stage.tsx             full-screen slide frame and controls shared by both players
  WalkthroughPlayer.tsx audio playback, auto-advance, resume
  DeckPlayer.tsx        slide navigation, resume, ?slide= links
content/segments.json   the 24 narration parts: text, audio file, slide shown
lib/content.ts          title, slide count, media paths, transcript grouping
public/media/
  slides/001–013.png    slide images (served as AVIF/WebP by next/image)
  audio/001–024.mp3     narration
  captions/001–024.vtt  caption files
```

## Changing the content

- **Narration text or order:** edit `content/segments.json`. `frameIndex` is the slide
  shown during that part, counting from 0.
- **A slide image:** replace the file in `public/media/slides/` and keep its name.
- **Adding slides:** add `014.png` and so on, then update `SLIDE_COUNT` in `lib/content.ts`.

## The LMS version

The original SCORM 1.2 zip still works in an LMS (Moodle, TalentLMS, Cornerstone and
others). This website does not report scores or completion to an LMS.
