import type { ReactNode } from "react";
import { Image as ImageIcon } from "lucide-react";
import { Anatomy, Browser, Callout, Code, Slide, Split, Title } from "./parts";
import { FlowArrow, ModuleOpener, PathBar, TopicDivider } from "./visuals";
import { PixelCurve, VectorCurve } from "./forms";
import type { SlideDef } from "./slides";

const M4 = "04 · Self-closing tags & images";

const VOID = [
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
];

function Dolphin({ w = 360 }: { w?: number }) {
  return (
    <svg viewBox="0 0 200 120" width={w} role="img" aria-label="blue dolphin">
      <rect width="200" height="120" rx="10" fill="oklch(0.93 0.04 235)" />
      <path
        d="M20 80 C 50 20, 120 20, 150 55 C 165 40, 178 36, 188 30 C 184 50, 176 62, 166 70 C 150 98, 70 112, 20 80 Z"
        fill="oklch(0.55 0.13 240)"
      />
      <circle cx="62" cy="52" r="4" fill="#fff" />
    </svg>
  );
}

export const PART2_IMAGES: SlideDef[] = [
  {
    title: "Self-closing tags & images",
    steps: 1,
    render: (_s, n) => (
      <ModuleOpener
        n={n}
        num="04"
        kicker="Module 04"
        title="Self-closing tags & images"
        items={[
          "Tags with no content",
          "Void elements",
          "The img tag",
          "Raster and vector images",
          "Inline SVG",
        ]}
      />
    ),
  },
  /* wrapping vs self-closing */
  {
    title: "Wrapping vs self-closing tags",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="Two kinds of tags" size="md">
          Wrapping vs self-closing tags
        </Title>
        <div className="mt-10 grid grid-cols-2 gap-10">
          <div className="slide-card rise flex flex-col gap-6 px-12 py-10">
            <div className="slide-kicker text-primary">Wrapping tag</div>
            <Code lines={["<p>Paragraph text</p>"]} size={38} />
            <div className="text-[30px] leading-snug">
              An opening tag, content, and a closing tag.
            </div>
          </div>
          <div
            className="slide-card flex flex-col gap-6 px-12 py-10 transition-opacity duration-500"
            style={{ opacity: s >= 1 ? 1 : 0.15 }}
          >
            <div className="slide-kicker text-primary">Self-closing tag</div>
            <Code lines={["<meta>", "<meta />"]} size={38} />
            <div className="text-[30px] leading-snug">
              No content, so there is no closing tag. The slash is optional.
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* void list */
  {
    title: "Void elements",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M4}>
        <Title
          kicker="The complete list"
          size="md"
          lead="HTML has 14 elements that never wrap content."
        >
          Void elements
        </Title>
        <div className="rise mt-10 grid grid-cols-7 gap-5">
          {VOID.map((t) => (
            <div
              key={t}
              className={`slide-mono rounded-[36px_12px_12px_12px] px-4 py-8 text-center text-[38px] font-bold ${
                t === "img" || t === "input" || t === "br" || t === "hr"
                  ? "bg-[image:var(--gradient-red)] text-white"
                  : "border-2 border-white/25 text-white/85"
              }`}
            >
              {`<${t}>`}
            </div>
          ))}
        </div>
        <Callout className="mt-12">We use img and input in this part; br and hr come next.</Callout>
      </Slide>
    ),
  },
  /* hr / br */
  {
    title: "hr and br",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="Two simple void tags" size="md">
          The hr and br tags
        </Title>
        <div className="rise mt-8 grid grid-cols-[1fr_1fr] gap-10">
          <div className="slide-card px-12 py-10">
            <div className="slide-kicker mb-4 text-primary">hr · horizontal rule</div>
            <Code lines={["<hr>", "<hr />"]} size={38} />
            <div className="mt-8 rounded-2xl bg-secondary px-8 py-8">
              <div className="mb-5 h-3 w-2/3 rounded-full bg-muted-foreground/30" />
              <hr className="border-t-[4px] border-foreground/70" />
              <div className="mt-5 h-3 w-1/2 rounded-full bg-muted-foreground/30" />
            </div>
          </div>
          <div className="slide-card px-12 py-10">
            <div className="slide-kicker mb-4 text-primary">br · line break</div>
            <Code lines={["<br>", "<br />"]} size={38} />
            <div className="mt-8 rounded-2xl bg-secondary px-8 py-8 text-[30px] leading-[1.6]">
              Roses are red,
              <br />
              Violets are blue
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* images divider */
  {
    title: "Images",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="Self-closing tags & images"
        title="Images"
        items={[
          "The img tag",
          "Local and remote sources",
          "Alternative text",
          "Raster vs vector",
          "SVG",
        ]}
        icon={<ImageIcon />}
      />
    ),
  },
  /* img anatomy */
  {
    title: "The img tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M4}>
        <Title
          kicker="Syntax"
          size="md"
          lead={
            [
              "img is a void tag: no closing tag.",
              "src is the path to the image file.",
              "alt describes the image in words.",
            ][s]
          }
        >
          The img tag
        </Title>
        <div className="mt-10 flex items-center justify-between gap-12">
          <div className="min-w-0 flex-1">
            <Anatomy
              size={s === 0 ? 64 : s === 1 ? 50 : 40}
              parts={[
                { text: "<img", label: "Tag name", at: "below" },
                ...(s >= 1
                  ? [
                      {
                        text: ' src="images/dolphin.jpg"',
                        label: "Source path",
                        at: "below" as const,
                      },
                    ]
                  : []),
                ...(s >= 2
                  ? [
                      {
                        text: ' alt="blue dolphin"',
                        label: "Alternative text",
                        at: "below" as const,
                      },
                    ]
                  : []),
                { text: ">", label: "" },
              ]}
            />
          </div>
          <div className="fade-in shrink-0" key={s} style={{ opacity: s >= 1 ? 1 : 0.15 }}>
            <Dolphin w={420} />
          </div>
        </div>
      </Slide>
    ),
  },
  /* remote vs local */
  {
    title: "Local vs remote images",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="Where is the file?" size="md">
          Local vs remote images
        </Title>
        <div className="mt-10 flex flex-col gap-8">
          <div className="slide-card flex items-center gap-8 px-10 py-8">
            <span className="slide-kicker w-[210px] text-primary">Remote</span>
            <Code
              lines={['<img src="https://img.com/dolphin.jpg" alt="blue dolphin">']}
              size={30}
              className="flex-1"
            />
          </div>
          <div
            className="slide-card flex items-center gap-8 px-10 py-8 transition-opacity duration-500"
            style={{ opacity: s >= 1 ? 1 : 0.12 }}
          >
            <span className="slide-kicker w-[210px] text-primary">Local</span>
            <Code
              lines={['<img src="images/dolphin.jpg" alt="blue dolphin">']}
              size={30}
              className="flex-1"
            />
          </div>
          <Callout>
            {s === 0
              ? "A full URL loads an image that lives on another server."
              : "A relative path loads an image from your own project folder."}
          </Callout>
        </div>
      </Slide>
    ),
  },
  /* alt text */
  {
    title: "Alternative text",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M4}>
        <Split
          asideWidth={700}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Accessibility"
                size="md"
                lead="alt text shows when the image fails to load and is read aloud by screen readers."
              >
                Why alt matters
              </Title>
            </div>
          }
        >
          <div className="flex flex-col gap-8">
            <Browser url="quill/index.html">
              <div className="flex items-center justify-center bg-white" style={{ height: 420 }}>
                {s === 0 ? (
                  <Dolphin w={460} />
                ) : (
                  <div className="flex flex-col items-center gap-4 text-muted-foreground">
                    <ImageIcon className="h-[90px] w-[90px]" />
                    <span className="text-[38px]">blue dolphin</span>
                  </div>
                )}
              </div>
            </Browser>
            <div className="slide-kicker text-primary">
              {s === 0 ? "Image loads" : "Image fails — alt text is shown"}
            </div>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* raster vs vector */
  {
    title: "Raster vs vector",
    steps: 2,
    render: (s, n) => {
      const col = (title: string, types: string[], text: string, vis: ReactNode, on: boolean) => (
        <div
          className={`slide-card flex flex-col items-center gap-6 px-10 py-10 transition-opacity duration-500`}
          style={{ opacity: on ? 1 : 0.15 }}
        >
          <div className="slide-kicker text-primary">{title}</div>
          <div className="w-[300px]">{vis}</div>
          <div className="flex gap-3">
            {types.map((t) => (
              <span
                key={t}
                className="slide-mono rounded-full bg-ink px-6 py-2 text-[28px] font-bold text-white"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="text-center text-[28px] leading-snug">{text}</div>
        </div>
      );
      return (
        <Slide n={n} module={M4}>
          <Title kicker="Image formats" size="md">
            Raster vs vector
          </Title>
          <div className="mt-8 grid grid-cols-2 gap-10">
            {col(
              "Raster",
              ["JPG", "PNG"],
              "A grid of pixels. Zoom in and it turns blocky.",
              <PixelCurve />,
              true,
            )}
            {col(
              "Vector",
              ["SVG", "AI"],
              "Math-based shapes. Always sharp at any size.",
              <VectorCurve />,
              s >= 1,
            )}
          </div>
        </Slide>
      );
    },
  },
  /* svg inline */
  {
    title: "Inline SVG",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M4}>
        <Split
          asideWidth={560}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Vector in code"
                size="md"
                lead="SVG is written in markup, so it can live right inside the HTML."
              >
                Inline SVG
              </Title>
              <div className="mt-8 flex h-[300px] w-[300px] items-center justify-center rounded-[60px_20px_20px_20px] bg-white text-primary">
                <svg
                  viewBox="0 0 24 24"
                  width="190"
                  height="190"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
              </div>
            </div>
          }
        >
          <Code
            size={34}
            lines={[
              '<svg stroke-width="1.5" fill="none">',
              '  <path d="M2.25 12l8.954-8.955c.44-.439',
              '    1.152-.439 1.591 0L21.75 12…" />',
              "</svg>",
            ]}
          />
        </Split>
      </Slide>
    ),
  },
  /* svg two ways */
  {
    title: "Two ways to use SVG",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="Same graphic, two methods" size="md">
          Two ways to use SVG
        </Title>
        <div className="mt-10 grid grid-cols-2 gap-10">
          <div className="slide-card flex flex-col gap-6 px-10 py-10">
            <div className="slide-kicker text-primary">1 · Inline in index.html</div>
            <Code lines={["<svg …>", "  <path … />", "</svg>"]} size={32} />
            <div className="text-[28px] leading-snug">The shapes are part of the page itself.</div>
          </div>
          <div
            className="slide-card flex flex-col gap-6 px-10 py-10 transition-opacity duration-500"
            style={{ opacity: s >= 1 ? 1 : 0.12 }}
          >
            <div className="slide-kicker text-primary">2 · As a file</div>
            <PathBar>images/logo.svg</PathBar>
            <Code lines={['<img src="images/logo.svg"', '  alt="Quill logo">']} size={28} />
            <div className="text-[28px] leading-snug">
              Keep it in the images folder and load it like any image.
            </div>
          </div>
        </div>
        <div className="hidden">
          <FlowArrow />
        </div>
      </Slide>
    ),
  },
];
