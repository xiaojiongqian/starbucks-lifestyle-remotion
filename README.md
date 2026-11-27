# Starbucks Lifestyle — Remotion Motion Graphics

A 12-second vertical (`720 × 1280`, `30 fps`, `361 frames`) Remotion motion-graphics composition inspired by Starbucks' *"More than just coffee"* editorial reel.

## Scene Breakdown

1. **Intro (`0.00s – 2.10s`, frames `0–63`)** — Radial mint-grey studio backdrop with a rotating Siren watermark, rising hero paper cup, sweeping `#01663E` S-curve ribbon, staggered italic typography (*"This is how Starbucks built a lifestyle"*), and blurred foreground framing cups.
2. **Frappuccino Trio (`2.13s – 3.43s`, frames `64–103`)** — Symmetric fan-out of Mocha, Caramel, and Matcha Frappuccinos inside a clockwise-revealing dashed circular orbit (*"More than just coffee"*), exiting via a fast upward carousel scroll.
3. **Experience Card (`3.33s – 5.80s`, frames `100–174`)** — Vertical carousel reveal of a miniature cup-shaped twilight café card over a diagonal green stripe (*"They focused on experience"*), with gentle Ken Burns push-in and foreground bokeh depth.
4. **Lifestyle Montage (`5.67s – 8.97s`, frames `170–269`)** — Three-beat editorial photo sequence (*"Morning routines"*, *"cozy cafés"*, *"work sessions"*) connected by a warm golden light-leak transition.
5. **Reframe (`8.97s – 9.97s`, frames `269–299`)** — Minimalist centered cup beat (*"It wasn't about coffee"*).
6. **Hero Close-Up (`10.00s – 12.00s`, frames `300–360`)** — Dramatic left-edge close-up of the vector coffee cup with subtle micro-print detail and staggered right-side display typography (*"It was about the feeling"*).

## Tech Stack

- **Remotion 4** (`remotion`, `@remotion/cli`, `@remotion/google-fonts`)
- **React 18** + **TypeScript**
- **Typography**: `Montserrat` (Light / Regular Italic) & `Lora` (Medium / SemiBold Italic)
- **Custom Vector Components**: `StudioBackground`, `SirenEmblem`, `CoffeeCup`, `BokehSilhouette`, `PhotoCard`

## Getting Started

```bash
# Install dependencies
npm install

# Typecheck
npm run typecheck

# Open Remotion Studio preview
npm run dev

# Render MP4 to out/starbucks-lifestyle.mp4
npm run render
```

## Output

Running `npm run render` outputs `out/starbucks-lifestyle.mp4` (`720 × 1280`, `30 fps`, `12.03s`, H.264 + AAC stereo audio).
