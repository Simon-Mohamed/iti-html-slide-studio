import type { ReactNode } from "react";
import {
  AtSign,
  Boxes,
  Code2,
  Eye,
  File,
  FileCode,
  FileText,
  Film,
  Folder,
  Globe,
  HardDrive,
  Hand,
  Image as ImageIcon,
  Keyboard,
  Layers,
  Link2,
  Mic,
  Monitor,
  Palette,
  Pencil,
  Sigma,
  Terminal,
  Type,
  Wrench,
  Zap,
} from "lucide-react";
import {
  Anatomy,
  Browser,
  Callout,
  Card,
  Code,
  DeckMock,
  JournalPage,
  LearnPage,
  Mark,
  Notes,
  Pin,
  Slide,
  Tag,
  Title,
} from "./parts";

export type SlideDef = {
  title: string;
  /** Number of pages (builds) this slide takes in the course deck. */
  steps: number;
  render: (step: number, n: number) => ReactNode;
};

const M1 = "01 · Introduction to HTML";
const M2 = "02 · HTML text";
const M3 = "03 · Hyperlinks & attributes";

const DOC = [
  "<!DOCTYPE html>",
  "<html>",
  "  <head>",
  "    <title>My first page</title>",
  "  </head>",
  "  <body>",
  "    <p>Hello, world</p>",
  "  </body>",
  "</html>",
];

function Section({
  n,
  num,
  kicker,
  title,
  items,
  icon,
}: {
  n: number;
  num: string;
  kicker: string;
  title: ReactNode;
  items?: string[] | undefined;
  icon: ReactNode;
}) {
  return (
    <Slide tone="red" n={n}>
      <div className="relative flex h-full items-center">
        <div className="pointer-events-none absolute right-[-20px] top-1/2 -translate-y-1/2 select-none font-mono text-[560px] font-bold leading-none opacity-[0.13]">
          {num}
        </div>
        <div className="d-fade relative">
          <div className="flex items-center gap-6">
            <span className="grid h-[92px] w-[92px] place-items-center rounded-full bg-white/20">{icon}</span>
            <span className="text-[28px] font-bold uppercase tracking-[0.14em] text-white/85">{kicker}</span>
          </div>
          <h2 className="mt-8 max-w-[1300px] text-[128px] font-extrabold leading-[1.02]">{title}</h2>
          {items && (
            <div className="mt-12 flex max-w-[1100px] flex-wrap gap-4">
              {items.map((i) => (
                <span key={i} className="rounded-full border-2 border-white/45 bg-white/12 px-8 py-3 text-[34px] font-semibold">
                  {i}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Slide>
  );
}

const ico = "h-[48px] w-[48px]";

function Studio({ src, alt }: { src?: string; alt?: string }) {
  return src ? <img src={src} alt={alt ?? ""} /> : null;
}
void Studio;

function Landscape() {
  return (
    <svg viewBox="0 0 320 220" className="h-[250px] w-[360px] rounded-2xl" role="img" aria-label="Illustration of a sunrise over hills">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffd9c7" />
          <stop offset="1" stopColor="#fff3e8" />
        </linearGradient>
      </defs>
      <rect width="320" height="220" fill="url(#sky)" />
      <circle cx="232" cy="78" r="38" fill="#e8553d" />
      <path d="M0 170 L80 100 L150 160 L220 110 L320 180 V220 H0Z" fill="#b3342c" opacity="0.85" />
      <path d="M0 190 L90 140 L170 190 L260 150 L320 195 V220 H0Z" fill="#7d1d1b" />
    </svg>
  );
}

function Tree({ rows, dense = false }: { dense?: boolean; rows: { name: string; kind: "disk" | "folder" | "file"; depth: number; mark?: boolean }[] }) {
  return (
    <div className={`flex flex-col ${dense ? "gap-1" : "gap-3"}`}>
      {rows.map((r) => (
        <div
          key={r.name + r.depth}
          className={`d-tree-row${r.mark ? " is-mark" : ""}`}
          style={{ marginLeft: r.depth * (dense ? 44 : 56), padding: r.mark ? "4px 18px" : "4px 0", width: "fit-content", fontSize: dense ? 28 : undefined }}
        >
          {r.depth > 0 && <span className="text-[#c9b7b4]">└</span>}
          {r.kind === "disk" && <HardDrive className="h-[40px] w-[40px] text-[var(--d-red)]" />}
          {r.kind === "folder" && <Folder className="h-[40px] w-[40px] text-[var(--d-red-light)]" />}
          {r.kind === "file" && <FileCode className="h-[40px] w-[40px] text-[#6f6366]" />}
          <span>{r.name}</span>
        </div>
      ))}
    </div>
  );
}

function TagGrid() {
  const all = [
    "a", "abbr", "address", "article", "aside", "audio", "b", "blockquote", "body", "button",
    "caption", "cite", "details", "div", "em", "figcaption", "footer", "head", "hr", "iframe",
    "img", "input", "label", "li", "map", "nav", "ol", "p", "script", "select",
    "span", "strong", "style", "sub", "sup", "svg", "table", "tbody", "td", "textarea",
  ];
  const common = new Set(["a", "body", "button", "div", "footer", "head", "img", "input", "label", "li", "nav", "ol", "p", "script", "select", "span", "textarea"]);
  return (
    <div className="grid grid-cols-5 gap-x-8 gap-y-3">
      {all.map((t) => (
        <span
          key={t}
          className={`rounded-2xl border-2 px-5 py-2 text-center font-mono text-[32px] font-semibold ${
            common.has(t)
              ? "border-[var(--d-red)] bg-[var(--d-red)] text-white"
              : "border-[var(--d-line)] bg-white text-[#b9aaa7]"
          }`}
        >
          {`<${t}>`}
        </span>
      ))}
    </div>
  );
}

function HierarchyRow({ show, code, chip }: { show: boolean; code: string; chip?: ReactNode }) {
  return (
    <div className="grid grid-cols-[640px_1fr] items-center" style={{ opacity: show ? 1 : 0, transition: "opacity .3s", height: 104 }}>
      <div className="font-mono text-[44px] font-semibold">
        <Code lines={[code]} size={44} className="!rounded-2xl !px-8 !py-3" />
      </div>
      <div className="pl-10">{chip}</div>
    </div>
  );
}

const chip = (t: string) => <span className="inline-block rounded-full bg-[var(--d-soft)] px-7 py-2 text-[30px] font-bold text-[var(--d-red-deep)]">{t}</span>;

export const SLIDES: SlideDef[] = [
  /* 1 */
  {
    title: "HTML — presentation slides",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="red" n={n}>
        <div className="d-fade flex h-full flex-col justify-center">
          <div className="flex items-center gap-6">
            <span className="grid h-[104px] w-[104px] place-items-center rounded-full bg-white/20">
              <Code2 className="h-[56px] w-[56px]" />
            </span>
            <span className="text-[30px] font-bold uppercase tracking-[0.14em] text-white/85">Information Technology Institute · Menoufia</span>
          </div>
          <h1 className="mt-10 text-[260px] font-extrabold leading-[0.95]">HTML</h1>
          <p className="mt-6 max-w-[1100px] text-[52px] font-medium leading-[1.25] text-white/90">
            Web development course · Part 1 presentation slides
          </p>
        </div>
      </Slide>
    ),
  },
  /* 2 */
  {
    title: "Course map",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module="Course map">
        <Title kicker="Where we are going">Seven topics, one language</Title>
        <div className="d-fade grid grid-cols-4 gap-7">
          {[
            [<Code2 key="a" className={ico} />, "01", "Introduction to HTML"],
            [<Type key="b" className={ico} />, "02", "HTML text"],
            [<Link2 key="c" className={ico} />, "03", "Hyperlinks & attributes"],
            [<ImageIcon key="d" className={ico} />, "04", "Self-closing tags & images"],
            [<AtSign key="e" className={ico} />, "05", "HTML forms"],
            [<Boxes key="f" className={ico} />, "06", "Containers & semantic HTML"],
            [<Sigma key="g" className={ico} />, "07", "Scientific HTML"],
          ].map(([icon, num, label], i) => (
            <Card key={String(num)} className={`flex min-h-[270px] flex-col justify-between ${i < 3 ? "is-on" : ""}`}>
              <div className="flex items-center justify-between text-[var(--d-red)]">
                {icon as ReactNode}
                <span className="font-mono text-[34px] font-bold">{num as string}</span>
              </div>
              <div className="text-[38px] font-bold leading-[1.15]">{label as string}</div>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-[28px] text-[var(--d-muted)]">Topics 01–03 are covered in this part.</p>
      </Slide>
    ),
  },
  /* 3–4 */
  {
    title: "Introduction to HTML",
    steps: 2,
    render: (s, n) => (
      <Section
        n={n}
        num="01"
        kicker="Module 01"
        title="Introduction to HTML"
        items={s >= 1 ? ["What is HTML", "HTML tags & elements"] : undefined}
        icon={<Code2 className="h-[52px] w-[52px]" />}
      />
    ),
  },
  /* 5–6 */
  {
    title: "What is HTML?",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Definition">What is HTML?</Title>
        <div className="d-fade relative mt-6 flex flex-col items-center">
          <div className="flex gap-8">
            {["H", "T", "M", "L"].map((l) => (
              <span key={l} className="grid h-[250px] w-[250px] place-items-center rounded-[40px] bg-[var(--d-red)] font-mono text-[170px] font-bold text-white shadow-lg">
                {l}
              </span>
            ))}
          </div>
          <div className="mt-8 grid w-[1160px] grid-cols-2 gap-8 text-center" style={{ opacity: s >= 1 ? 1 : 0, transition: "opacity .4s" }}>
            <div className="rounded-3xl border-2 border-[var(--d-red)] bg-white p-6">
              <div className="text-[48px] font-extrabold">HyperText</div>
              <div className="mt-2 text-[28px] text-[var(--d-muted)]">Linking between webpages</div>
              <div className="mt-4 flex justify-center gap-4">
                <Tag>Internal</Tag>
                <Tag>External</Tag>
              </div>
            </div>
            <div className="rounded-3xl border-2 border-[var(--d-red)] bg-white p-6">
              <div className="text-[48px] font-extrabold">Markup Language</div>
              <div className="mt-2 text-[28px] text-[var(--d-muted)]">A special syntax</div>
              <div className="mt-4 flex justify-center">
                <Tag>Tags written in &lt; &gt;</Tag>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* 7 */
  {
    title: "A page and its parts",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Example">Every part of a page is an element</Title>
        <Browser url="top-5-places.html" className="d-fade mx-auto w-[1500px]">
          <div className="mp" style={{ padding: "64px 70px 48px" }}>
            <Mark label="Heading" side="left">
              <h1 className="mp-h1" style={{ textAlign: "left", fontSize: 52 }}>Top 5 Places to Study</h1>
            </Mark>
            <div style={{ height: 52 }} />
            <Mark label="Paragraph" side="left">
              <p className="mp-p" style={{ maxWidth: "none" }}>My list of the quiet corners where I get the most done.</p>
            </Mark>
            <div className="mt-14 flex items-start gap-20">
              <Mark label="Image" side="left">
                <Landscape />
              </Mark>
              <Mark label="Numbered list" side="left">
                <ol className="list-decimal pl-12 text-[34px] leading-[1.5]">
                  <li>The library</li>
                  <li>A quiet lab</li>
                  <li>Campus garden</li>
                  <li>Home desk</li>
                  <li>Coffee shop</li>
                </ol>
              </Mark>
            </div>
          </div>
        </Browser>
      </Slide>
    ),
  },
  /* 8 */
  {
    title: "The foundation of a webpage",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="The big picture" lead="HTML is needed on every webpage in order to display content.">
          HTML is the foundation of a webpage
        </Title>
        <div className="d-fade mt-4 grid grid-cols-3 gap-8">
          {[
            [<Layers key="a" className="h-[64px] w-[64px]" />, "HTML", "Structure and content", true],
            [<Palette key="b" className="h-[64px] w-[64px]" />, "CSS", "Colours, fonts and layout", false],
            [<Zap key="c" className="h-[64px] w-[64px]" />, "JavaScript", "Behaviour and interaction", false],
          ].map(([icon, name, text, main]) => (
            <div
              key={name as string}
              className={`flex min-h-[330px] flex-col justify-between rounded-[32px] p-10 ${main ? "bg-[var(--d-red)] text-white shadow-xl" : "d-card"}`}
            >
              {icon as ReactNode}
              <div>
                <div className="text-[64px] font-extrabold">{name as string}</div>
                <div className={`mt-2 text-[32px] ${main ? "text-white/85" : "text-[var(--d-muted)]"}`}>{text as string}</div>
              </div>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  /* 9–11 */
  {
    title: "HTML tags",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Anatomy" lead="A tag wraps content and gives instructions to the browser.">
          HTML tags
        </Title>
        <div className="d-fade mt-10">
          {s === 0 && (
            <Anatomy
              size={104}
              parts={[
                { text: "<p>", label: "Opening tag" },
                { text: "  Hello, ITI  ", label: "Content", at: "below", kind: "text" },
                { text: "</p>", label: "Closing tag" },
              ]}
            />
          )}
          {s === 1 && (
            <Anatomy
              size={92}
              parts={[
                { text: "<", label: "Left angle bracket", at: "below" },
                { text: "p", label: "Tag name" },
                { text: ">", label: "Right angle bracket", at: "below" },
                { text: " Hello ", label: "Content", kind: "text" },
                { text: "<", label: "Left angle bracket", at: "below" },
                { text: "/", label: "Forward slash" },
                { text: "p", label: "Tag name" },
                { text: ">", label: "Right angle bracket", at: "below" },
              ]}
            />
          )}
          {s === 2 && (
            <div className="flex flex-col items-center">
              <div className="font-mono text-[104px] font-semibold leading-none">
                <span className="text-[var(--d-red)]">{"<p>"}</span>Hello, ITI<span className="text-[var(--d-red)]">{"</p>"}</span>
              </div>
              <div className="mt-6 h-[34px] w-[820px] rounded-b-2xl border-x-[6px] border-b-[6px] border-[var(--d-red)]" />
              <div className="mt-4 text-[34px] font-bold uppercase tracking-[0.1em] text-[var(--d-red)]">Element</div>
              <Callout>Opening tag + content + closing tag = one HTML element.</Callout>
            </div>
          )}
        </div>
      </Slide>
    ),
  },
  /* 12 */
  {
    title: "List of HTML tags",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="There are a lot of tags!">A sample of HTML tags</Title>
        <div className="d-fade">
          <TagGrid />
        </div>
        <Callout>Only a handful of them are commonly used — the highlighted ones.</Callout>
      </Slide>
    ),
  },
  /* 13 */
  {
    title: "HTML files",
    steps: 1,
    render: (_s, n) => (
      <Section
        n={n}
        num="01"
        kicker="Introduction to HTML"
        title="HTML files"
        items={["Different types of files", "How to save HTML files"]}
        icon={<FileCode className="h-[52px] w-[52px]" />}
      />
    ),
  },
  /* 14 */
  {
    title: "File types",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Files" lead="All digital assets have a file type that tells us how the data is structured, encoded and stored.">
          File types
        </Title>
        <div className="d-fade mt-2 grid grid-cols-4 gap-7">
          {[
            [<ImageIcon key="a" className="h-[72px] w-[72px]" />, "Images", [".jpg", ".png"]],
            [<Mic key="b" className="h-[72px] w-[72px]" />, "Audio", [".mp3", ".wav"]],
            [<Film key="c" className="h-[72px] w-[72px]" />, "Video", [".mp4", ".mov"]],
            [<FileText key="d" className="h-[72px] w-[72px]" />, "Documents", [".pdf", ".txt", ".html"]],
          ].map(([icon, name, ext]) => (
            <Card key={name as string} className={`flex min-h-[380px] flex-col items-center gap-6 text-center ${name === "Documents" ? "is-on" : ""}`}>
              <span className="text-[var(--d-red)]">{icon as ReactNode}</span>
              <div className="text-[44px] font-extrabold">{name as string}</div>
              <div className="flex flex-col gap-3">
                {(ext as string[]).map((e) => (
                  <span
                    key={e}
                    className={`rounded-xl px-5 py-1 font-mono text-[34px] font-semibold ${e === ".html" ? "bg-[var(--d-red)] text-white" : "bg-[#f3ecea]"}`}
                  >
                    {e}
                  </span>
                ))}
              </div>
              {name === "Documents" && <span className="text-[24px] font-bold uppercase tracking-wider text-[var(--d-red)]">HTML file extension</span>}
            </Card>
          ))}
        </div>
      </Slide>
    ),
  },
  /* 15 */
  {
    title: "Creating, editing and viewing files",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Two tools, one file" lead="Files are often created and edited in one program and viewed in another.">
          Creating, editing and viewing files
        </Title>
        <div className="d-fade mt-2 grid grid-cols-2 gap-10">
          {[
            ["Images", <ImageIcon key="a" className="h-[64px] w-[64px]" />, "Photo editor", <Eye key="b" className="h-[64px] w-[64px]" />, "Image viewer", ".jpg"],
            ["HTML", <Code2 key="c" className="h-[64px] w-[64px]" />, "Code editor", <Globe key="d" className="h-[64px] w-[64px]" />, "Web browser", ".html"],
          ].map(([name, i1, l1, i2, l2, ext]) => (
            <Card key={name as string} className="flex min-h-[420px] flex-col">
              <Tag>{name as string}</Tag>
              <div className="mt-8 flex flex-1 items-center justify-between gap-4">
                <div className="flex w-[240px] flex-col items-center gap-3 text-center text-[var(--d-red)]">
                  {i1 as ReactNode}
                  <div className="text-[32px] font-bold text-[var(--d-ink)]">{l1 as string}</div>
                  <div className="text-[24px] font-semibold uppercase tracking-wider text-[var(--d-muted)]">Create / edit</div>
                </div>
                <div className="flex flex-1 flex-col items-center">
                  <span className="font-mono text-[30px] font-bold text-[var(--d-red)]">{ext as string}</span>
                  <div className="relative h-[6px] w-full rounded bg-[var(--d-red)]">
                    <span className="absolute -right-1 -top-[11px] h-0 w-0 border-y-[14px] border-l-[22px] border-y-transparent border-l-[var(--d-red)]" />
                  </div>
                </div>
                <div className="flex w-[240px] flex-col items-center gap-3 text-center text-[var(--d-red)]">
                  {i2 as ReactNode}
                  <div className="text-[32px] font-bold text-[var(--d-ink)]">{l2 as string}</div>
                  <div className="text-[24px] font-semibold uppercase tracking-wider text-[var(--d-muted)]">View</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Slide>
    ),
  },
  /* 16 */
  {
    title: "Saving HTML files",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Naming rules" lead="HTML files are saved in lower case, and file names with several words are separated by hyphens.">
          Saving HTML files
        </Title>
        <div className="d-fade mt-8">
          <Anatomy
            size={120}
            parts={[
              { text: "first", label: "Lower case" },
              { text: "-", label: "Hyphen", at: "below" },
              { text: "page", label: "Lower case" },
              { text: ".html", label: "HTML file extension", at: "below" },
            ]}
          />
        </div>
      </Slide>
    ),
  },
  /* 17–18 */
  {
    title: "HTML document structure — boilerplate",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Document structure" lead="Every HTML document requires “boilerplate” code.">
          HTML document structure
        </Title>
        <div className="d-fade mt-2">
          {s === 0 ? (
            <div className="grid grid-cols-[1100px_1fr] items-center gap-14">
              <div className="rounded-[10px] border-2 border-[var(--d-line)] bg-white p-12 shadow-lg">
                <div className="text-[38px] font-extrabold">Clause 11 — Governing law</div>
                <p className="mt-4 text-[32px] leading-[1.45] text-[var(--d-muted)]">
                  This agreement shall be governed by the laws of Egypt.
                </p>
                <div className="mt-8 h-[10px] w-full rounded bg-[#efe6e4]" />
                <div className="mt-4 h-[10px] w-[70%] rounded bg-[#efe6e4]" />
              </div>
              <Callout>Like a contract, a page starts from standard text that every document needs.</Callout>
            </div>
          ) : (
            <div className="grid grid-cols-[1100px_1fr] items-center gap-14">
              <div>
                <div className="mb-3 font-mono text-[28px] font-semibold text-[var(--d-red)]">first-page.html</div>
                <Code lines={["<p>Hello, world</p>"]} />
              </div>
              <Callout>Incomplete — and could cause rendering issues.</Callout>
            </div>
          )}
        </div>
      </Slide>
    ),
  },
  /* 19–20 */
  {
    title: "HTML document structure — template",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Document structure" lead="Every HTML document requires “boilerplate” code.">
          HTML document structure
        </Title>
        <div className="d-fade grid grid-cols-[1000px_1fr] items-center gap-14">
          <Code lines={DOC} dim={s === 1 ? [1, 2, 3, 4, 5, 6, 7, 8] : []} />
          <Callout>
            {s === 0
              ? "An HTML template, or boilerplate, provides the basic structure and essential elements needed for a webpage."
              : "Let’s take it one piece at a time — starting with the first line."}
          </Callout>
        </div>
      </Slide>
    ),
  },
  /* 21–22 */
  {
    title: "DOCTYPE",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Line one" lead={s === 0 ? "It flags to the browser that this is an HTML5 file." : "Like the different versions of PowerPoint files."}>
          DOCTYPE
        </Title>
        <div className="d-fade mt-4">
          {s === 0 ? (
            <div className="grid gap-8">
              <div className="grid grid-cols-[780px_1fr] items-center gap-12">
                <Code lines={["<!DOCTYPE html>"]} tags={{ 0: "HTML5" }} />
                <Callout>Not an HTML element — it is an instruction.</Callout>
              </div>
              <div>
                <div className="mb-3 text-[26px] font-bold uppercase tracking-[0.12em] text-[var(--d-muted)]">Older version</div>
                <div className="rounded-3xl border-4 border-dashed border-[#d9c9c6] bg-white p-6 font-mono text-[26px] leading-[1.5] text-[var(--d-muted)]">
                  {'<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">'}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-10">
              <Card className="flex min-h-[360px] flex-col items-center justify-center gap-4 text-center">
                <FileText className="h-[72px] w-[72px] text-[#b9aaa7]" />
                <span className="rounded-xl bg-[#f3ecea] px-6 py-2 font-mono text-[44px] font-bold">.ppt</span>
                <div className="text-[30px] text-[var(--d-muted)]">Older version</div>
              </Card>
              <Card className="is-on flex min-h-[360px] flex-col items-center justify-center gap-4 text-center">
                <FileText className="h-[72px] w-[72px] text-[var(--d-red)]" />
                <span className="rounded-xl bg-[var(--d-red)] px-6 py-2 font-mono text-[44px] font-bold text-white">.pptx</span>
                <div className="text-[30px] text-[var(--d-muted)]">More recent version, with additional features</div>
              </Card>
            </div>
          )}
        </div>
      </Slide>
    ),
  },
  /* 23–25 */
  {
    title: "The html tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Line two" lead={s === 2 ? "Equivalent to PowerPoint itself, where we make the slides and save information about it." : undefined}>
          The &lt;html&gt; tag
        </Title>
        <div className="d-fade mt-2">
          {s < 2 ? (
            <div className="grid grid-cols-[1000px_1fr] items-center gap-14">
              <Code lines={DOC} dim={[2, 3, 4, 5, 6, 7]} hl={s === 1 ? [1, 8] : []} />
              {s === 1 && <Callout>The root HTML element, which wraps all other elements.</Callout>}
            </div>
          ) : (
            <div className="mx-auto w-[1180px]">
              <DeckMock mode="empty" />
            </div>
          )}
        </div>
      </Slide>
    ),
  },
  /* 26–28 */
  {
    title: "The head tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Inside html" lead={s === 2 ? "Equivalent to the properties of the presentation, which are not visible on the slides." : undefined}>
          The &lt;head&gt; tag
        </Title>
        <div className="d-fade mt-2">
          {s < 2 ? (
            <div className="grid grid-cols-[1000px_1fr] items-center gap-14">
              <Code lines={DOC} dim={[5, 6, 7]} hl={s === 1 ? [2, 3, 4] : []} />
              {s === 1 && <Callout>Contains key information about the document that does not appear on the webpage.</Callout>}
            </div>
          ) : (
            <div className="mx-auto w-[1180px]">
              <DeckMock mode="props" />
            </div>
          )}
        </div>
      </Slide>
    ),
  },
  /* 29–31 */
  {
    title: "The body tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Inside html" lead={s === 2 ? "Equivalent to the content of a presentation." : undefined}>
          The &lt;body&gt; tag
        </Title>
        <div className="d-fade mt-2">
          {s < 2 ? (
            <div className="grid grid-cols-[1000px_1fr] items-center gap-14">
              <Code lines={DOC} dim={s === 0 ? [] : [2, 3, 4]} hl={s === 1 ? [5, 6, 7] : []} />
              {s === 1 && <Callout>Contains all the visible content on a webpage.</Callout>}
            </div>
          ) : (
            <div className="mx-auto w-[1180px]">
              <DeckMock mode="content" />
            </div>
          )}
        </div>
      </Slide>
    ),
  },
  /* 32 */
  {
    title: "Boilerplate shortcut",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Work faster">Boilerplate shortcut</Title>
        <div className="d-fade grid grid-cols-[1180px_1fr] gap-12">
          <Code
            size={24}
            lines={[
              "<!DOCTYPE html>",
              '<html lang="en">',
              "  <head>",
              '    <meta charset="UTF-8">',
              '    <meta name="viewport" content="width=device-width, initial-scale=1">',
              "    <title>My first page</title>",
              "  </head>",
              "  <body>",
              "    <p>Hello, world</p>",
              "  </body>",
              "</html>",
            ]}
            tags={{ 1: "1", 2: "4", 3: "2", 4: "3" }}
          />
          <Notes
            items={[
              { n: 1, title: "lang", text: "The primary language of the document — en, es, fr, ja…" },
              { n: 2, title: "charset", text: "How computers store numbers, letters, symbols and special characters." },
              { n: 3, title: "viewport", text: "Makes content display correctly across devices, especially mobile." },
              { n: 4, title: "head", text: "Provides important information to browsers." },
            ]}
          />
        </div>
      </Slide>
    ),
  },
  /* 33 */
  {
    title: "Nesting & indenting",
    steps: 1,
    render: (_s, n) => (
      <Section
        n={n}
        num="01"
        kicker="Introduction to HTML"
        title="Nesting & indenting"
        items={["Nesting", "Indenting"]}
        icon={<Hand className="h-[52px] w-[52px]" />}
      />
    ),
  },
  /* 34 */
  {
    title: "Nesting",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Parents and children">Nesting</Title>
        <div className="d-fade grid grid-cols-[1100px_1fr] items-center gap-12">
          <Code
            lines={DOC}
            tags={{ 1: "parent", 2: "child · parent", 3: "child", 5: "child · parent", 6: "child" }}
            size={34}
          />
          <Callout>HTML elements are placed inside one another, creating a hierarchical structure.</Callout>
        </div>
      </Slide>
    ),
  },
  /* 35 */
  {
    title: "Nesting — dolls",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Think of it this way">Elements fit inside elements</Title>
        <div className="d-fade mx-auto flex flex-col items-center">
          {[
            ["p", 700, "#df6f64"],
            ["section", 920, "#ee9f96"],
            ["body", 1140, "#f6cfc9"],
            ["html", 1360, "#fbe9e7"],
          ].reduce<ReactNode>(
            (inner, [name, w, bg]) => (
              <div
                className="rounded-[36px] p-7 text-left"
                style={{ width: Number(w), background: String(bg), boxShadow: "inset 0 0 0 3px rgb(120 30 30 / 18%)" }}
              >
                <div className="mb-3 font-mono text-[30px] font-bold text-[var(--d-red-deep)]">{`<${name}>`}</div>
                {inner}
              </div>
            ),
            <div className="rounded-[26px] bg-white p-6 text-center font-mono text-[34px] font-bold text-[var(--d-red-deep)]">{"<em>Hello</em>"}</div>,
          )}
        </div>
      </Slide>
    ),
  },
  /* 36–37 */
  {
    title: "Indenting",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Readable code">Indenting</Title>
        <div className="d-fade grid grid-cols-[1000px_1fr] items-center gap-14">
          <Code
            lines={s === 0 ? DOC.map((l) => l.trimStart()) : DOC}
            guides={s === 1}
          />
          <Callout>
            {s === 0
              ? "Very difficult to read and to see which HTML elements are nested."
              : "Indentation visually organises code, so you can quickly identify the hierarchy of elements."}
          </Callout>
        </div>
      </Slide>
    ),
  },
  /* 38 */
  {
    title: "HTML text",
    steps: 1,
    render: (_s, n) => (
      <Section n={n} num="02" kicker="Module 02" title="HTML text" icon={<Type className="h-[52px] w-[52px]" />} />
    ),
  },
  /* 39 */
  {
    title: "Headings",
    steps: 1,
    render: (_s, n) => (
      <Section
        n={n}
        num="02"
        kicker="HTML text"
        title="Headings"
        items={["How headings are used", "The heading tag", "Heading hierarchy"]}
        icon={<Type className="h-[52px] w-[52px]" />}
      />
    ),
  },
  /* 40–41 */
  {
    title: "What are headings?",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Structure" lead="Headings break up the different sections of a webpage.">
          What are headings?
        </Title>
        <Browser url="pixelpath.example" className="d-fade mx-auto w-[1500px]">
          <LearnPage
            part={s === 0 ? "hero" : "section"}
            marks={s === 0 ? { h1: "Main heading" } : { h2: "Section heading", h3: "Sub heading" }}
          />
        </Browser>
      </Slide>
    ),
  },
  /* 42–43 */
  {
    title: "The heading tag",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Syntax">The heading tag</Title>
        <div className="d-fade mt-6">
          {s === 0 ? (
            <Anatomy
              size={104}
              parts={[
                { text: "<h", label: "Heading", at: "below" },
                { text: "1", label: "Level or hierarchy", at: "below" },
                { text: ">", label: "Opening tag" },
                { text: " Get Started ", label: "Content", kind: "text" },
                { text: "</h1>", label: "Closing tag" },
              ]}
            />
          ) : (
            <div className="grid grid-cols-[900px_1fr] items-center gap-14">
              <Code
                lines={[1, 2, 3, 4, 5, 6].map((i) => `<h${i}>Heading ${i}</h${i}>`)}
                size={44}
              />
              <Callout>There are 6 different heading tags.</Callout>
            </div>
          )}
        </div>
      </Slide>
    ),
  },
  /* 44–50 */
  {
    title: "Heading hierarchy",
    steps: 7,
    render: (s, n) => {
      const showTable = s === 0 || s === 2 || s === 4 || s === 6;
      return (
        <Slide n={n} module={M2}>
          <Title kicker="Structure" lead="Headings are used to achieve a clear and logical structure.">
            Heading hierarchy
          </Title>
          {showTable ? (
            <div className="d-fade relative mt-2">
              <div className="relative">
                <HierarchyRow
                  show
                  code="<h1>Heading 1</h1>"
                  chip={
                    <div className="flex items-center gap-6">
                      {chip("Highest level · main title")}
                      <span className="rounded-full bg-[var(--d-red)] px-6 py-1 text-[26px] font-bold text-white">Only used once!</span>
                    </div>
                  }
                />
                <HierarchyRow show={s >= 2} code="<h2>Heading 2</h2>" chip={chip("Heading that groups content")} />
                <HierarchyRow show={s >= 4} code="<h3>Heading 3</h3>" chip={chip("Subheadings with decreasing importance")} />
                <HierarchyRow show={s >= 4} code="<h4>Heading 4</h4>" />
                <HierarchyRow show={s >= 4} code="<h5>Heading 5</h5>" />
                <HierarchyRow show={s >= 4} code="<h6>Heading 6</h6>" />
                {s >= 6 && (
                  <div className="absolute -left-[78px] top-0 flex h-full flex-col items-center">
                    <div className="h-full w-[8px] rounded bg-gradient-to-b from-[var(--d-red)] to-[#e8c8c4]" />
                    <span className="absolute bottom-[-6px] h-0 w-0 border-x-[22px] border-t-[30px] border-x-transparent border-t-[#e8c8c4]" />
                    <span className="absolute left-[24px] top-[42%] w-[200px] -rotate-90 origin-left text-[22px] font-bold uppercase tracking-wider text-[var(--d-red)]">
                      Decreasing importance
                    </span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="d-fade mt-2">
              <div className="mb-4 flex items-center gap-4">
                <Code lines={[s === 1 ? "<h1>Learn to build the web</h1>" : s === 3 ? "<h2>Everything you need to practise</h2>" : "<h3>Practice labs</h3>"]} size={38} className="!rounded-2xl !py-3" />
              </div>
              <Browser url="pixelpath.example" className="mx-auto w-[1500px]">
                <LearnPage
                  part={s === 1 ? "hero" : "section"}
                  marks={s === 1 ? { h1: "Main heading" } : s === 3 ? { h2: "Section heading" } : { h3: "Sub heading" }}
                />
              </Browser>
            </div>
          )}
        </Slide>
      );
    },
  },
  /* 51–53 */
  {
    title: "Headings in a real homepage",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Daftar journal app">Spot the headings</Title>
        <Browser url="daftar.example" className="d-fade mx-auto w-[1500px]">
          {s === 0 && <JournalPage part="hero" marks={{ h1: "Heading 1" }} />}
          {s === 1 && <JournalPage part="section" marks={{ h2: "Heading 2", h3: "Heading 3" }} />}
          {s === 2 && <JournalPage part="cta" marks={{ h2: "Heading 2" }} />}
        </Browser>
      </Slide>
    ),
  },
  /* 54 */
  {
    title: "Paragraphs",
    steps: 1,
    render: (_s, n) => (
      <Section
        n={n}
        num="02"
        kicker="HTML text"
        title="Paragraphs"
        items={["Where paragraphs are used", "The paragraph tag"]}
        icon={<Type className="h-[52px] w-[52px]" />}
      />
    ),
  },
  /* 55–57 */
  {
    title: "What are paragraphs?",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Text" lead="Paragraphs are structural text units that group together related ideas.">
          What are paragraphs?
        </Title>
        <Browser url={s === 2 ? "privacy.example" : "pixelpath.example"} className="d-fade mx-auto w-[1500px]">
          {s === 0 && <LearnPage part="hero" marks={{ p1: "Single sentence paragraph" }} />}
          {s === 1 && <LearnPage part="section" marks={{ p2: "Multi-sentence paragraph" }} />}
          {s === 2 && (
            <div className="mp" style={{ padding: "40px 70px" }}>
              <h2 className="mp-h2" style={{ fontSize: 40, textAlign: "left" }}>How we use your data</h2>
              <div className="mt-8 flex flex-col gap-10">
                {[
                  "We keep the information you give us, such as your name and email, only for as long as your account is active. You can ask us to remove it at any time.",
                  "We never sell personal details to other companies. When we work with a partner, we share only what is needed for the service to run.",
                  "If this policy changes, we will tell you by email before the new version applies, so you always have time to review it.",
                ].map((t, i) => (
                  <Mark key={i} label={i === 0 ? "Multiple paragraphs" : undefined} side="right">
                    <p className="mp-p" style={{ maxWidth: "none", textAlign: "left", fontSize: 25 }}>{t}</p>
                  </Mark>
                ))}
              </div>
            </div>
          )}
        </Browser>
      </Slide>
    ),
  },
  /* 58 */
  {
    title: "The paragraph tag",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Syntax">The paragraph tag</Title>
        <div className="d-fade mt-10">
          <Anatomy
            size={104}
            parts={[
              { text: "<p>", label: "Paragraph opening tag" },
              { text: " Paragraph text ", label: "Paragraph content", kind: "text" },
              { text: "</p>", label: "Paragraph closing tag" },
            ]}
          />
        </div>
      </Slide>
    ),
  },
  /* 59–61 */
  {
    title: "Paragraphs in a real homepage",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Daftar journal app">Spot the paragraphs</Title>
        <Browser url="daftar.example" className="d-fade mx-auto w-[1500px]">
          {s === 0 && <JournalPage part="hero" marks={{ p1: "Paragraph" }} />}
          {s === 1 && <JournalPage part="section" marks={{ p2: "Paragraph" }} />}
          {s === 2 && <JournalPage part="footer" marks={{ p3: "Paragraph" }} />}
        </Browser>
      </Slide>
    ),
  },
  /* 62 */
  {
    title: "Lists",
    steps: 1,
    render: (_s, n) => (
      <Section
        n={n}
        num="02"
        kicker="HTML text"
        title="Lists"
        items={["Ordered lists", "Unordered lists", "Nested lists"]}
        icon={<Type className="h-[52px] w-[52px]" />}
      />
    ),
  },
  /* 63 */
  {
    title: "List types",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Two kinds" lead="There are 2 list types in HTML, used for different purposes.">
          List types
        </Title>
        <div className="d-fade mt-4 grid grid-cols-2 gap-10">
          {[
            ["Ordered", "Numbered", true],
            ["Unordered", "Bulleted", false],
          ].map(([name, kind, ord]) => (
            <Card key={name as string} className="flex min-h-[400px] flex-col justify-between">
              <div className="flex flex-col gap-5">
                {[200, 270, 230].map((w, i) => (
                  <div key={i} className="flex items-center gap-5">
                    {ord ? (
                      <span className="w-[40px] font-mono text-[38px] font-bold text-[var(--d-red)]">{i + 1}.</span>
                    ) : (
                      <span className="mx-[12px] h-[18px] w-[18px] rounded-full bg-[var(--d-red)]" />
                    )}
                    <span className="h-[18px] rounded-full bg-[#e8d9d6]" style={{ width: w }} />
                  </div>
                ))}
              </div>
              <div>
                <div className="text-[48px] font-extrabold">{name as string}</div>
                <div className="text-[30px] text-[var(--d-muted)]">{kind as string}</div>
              </div>
            </Card>
          ))}
        </div>
      </Slide>
    ),
  },
  /* 64 */
  {
    title: "Ordered list",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Numbers" lead="A list with numbers that presents items in a clear and organised way.">
          Ordered list
        </Title>
        <Browser url="publish-guide.example" className="d-fade mx-auto w-[1400px]">
          <div className="mp" style={{ padding: "40px 80px 50px" }}>
            <h2 className="mp-h2" style={{ fontSize: 40, textAlign: "left" }}>Publish your first page</h2>
            <div className="mt-12">
              <Mark label="Numbers" side="left">
                <ol className="list-decimal pl-14 text-[32px] leading-[1.6]">
                  <li>Create a folder for your site</li>
                  <li>Add a file named index.html</li>
                  <li>Write the boilerplate</li>
                  <li>Add a heading and a paragraph</li>
                  <li>Save the file</li>
                  <li>Open it in your browser</li>
                </ol>
              </Mark>
            </div>
          </div>
        </Browser>
      </Slide>
    ),
  },
  /* 65 */
  {
    title: "Ordered list tags",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Syntax">Ordered list tags</Title>
        <div className="d-fade grid grid-cols-[1000px_1fr] items-center gap-14">
          <Code
            size={42}
            guides
            lines={["<ol>", "  <li>Cairo</li>", "  <li>Alexandria</li>", "  <li>Aswan</li>", "</ol>"]}
            tags={{ 0: "list opening tag", 1: "list item" , 4: "list closing tag" }}
          />
          <Callout>List items are indented and nested inside the list tag.</Callout>
        </div>
      </Slide>
    ),
  },
  /* 66 */
  {
    title: "Unordered list",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Bullets" lead="A list with bullet points that presents items in an easy-to-read way.">
          Unordered list
        </Title>
        <Browser url="starter-kit.example" className="d-fade mx-auto w-[1400px]">
          <div className="mp" style={{ padding: "40px 80px 50px" }}>
            <h2 className="mp-h2" style={{ fontSize: 40, textAlign: "left" }}>What you need to start</h2>
            <div className="mt-12">
              <Mark label="Bullets" side="left">
                <ul className="list-disc pl-14 text-[32px] leading-[1.6]">
                  <li>A laptop with a modern browser</li>
                  <li>A code editor</li>
                  <li>A folder to keep your files</li>
                  <li>Curiosity</li>
                </ul>
              </Mark>
            </div>
          </div>
        </Browser>
      </Slide>
    ),
  },
  /* 67 */
  {
    title: "Unordered list tags",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Syntax">Unordered list tags</Title>
        <div className="d-fade grid grid-cols-[1000px_1fr] items-center gap-14">
          <Code
            size={42}
            guides
            lines={["<ul>", "  <li>Tomato</li>", "  <li>Basil</li>", "  <li>Cheese</li>", "</ul>"]}
            tags={{ 0: "list opening tag", 1: "list item", 4: "list closing tag" }}
          />
          <Callout>Same list items — only the outer tag changes.</Callout>
        </div>
      </Slide>
    ),
  },
  /* 68 */
  {
    title: "Nested lists",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="A list within a list">Nested lists</Title>
        <div className="d-fade grid grid-cols-[1000px_1fr] items-center gap-14">
          <Code
            size={34}
            guides
            lines={[
              "<ol>",
              "  <li>Initial research",
              "    <ul>",
              "      <li>Decide date and time</li>",
              "      <li>Set a budget</li>",
              "    </ul>",
              "  </li>",
              "  <li>Send out invitations</li>",
              "  <li>Arrange catering</li>",
              "</ol>",
            ]}
            tags={{ 0: "parent", 1: "child", 2: "nested list" }}
          />
          <Callout>The inner list lives inside a list item of the outer list.</Callout>
        </div>
      </Slide>
    ),
  },
  /* 69 */
  {
    title: "Nested list combinations",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Mix and match">Nested list combinations</Title>
        <div className="d-fade grid grid-cols-[220px_1fr_1fr] gap-6">
          <div />
          {["Ordered inside", "Unordered inside"].map((h) => (
            <div key={h} className="text-center text-[28px] font-bold uppercase tracking-[0.1em] text-[var(--d-red)]">2nd level · {h}</div>
          ))}
          {[
            ["1st level", "Ordered", "ol"],
            ["1st level", "Unordered", "ul"],
          ].map(([lv, name, outer]) => (
            <div key={name} className="contents">
              <div className="flex flex-col justify-center">
                <div className="text-[24px] font-bold uppercase tracking-wider text-[var(--d-muted)]">{lv}</div>
                <div className="text-[40px] font-extrabold">{name}</div>
              </div>
              {["ol", "ul"].map((inner) => {
                const Outer = outer as "ol" | "ul";
                const Inner = inner as "ol" | "ul";
                const cls = (t: string) => (t === "ol" ? "list-decimal" : "list-disc");
                return (
                  <Card key={inner} className="min-h-[250px]">
                    <Outer className={`${cls(outer as string)} pl-10 text-[30px] leading-[1.5]`}>
                      <li>
                        Item
                        <Inner className={`${cls(inner)} pl-10 text-[26px] text-[var(--d-muted)]`}>
                          <li>Sub item</li>
                          <li>Sub item</li>
                        </Inner>
                      </li>
                      <li>Item</li>
                    </Outer>
                  </Card>
                );
              })}
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  /* 70–71 */
  {
    title: "Lists in a real homepage",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Daftar journal app">Spot the lists</Title>
        <Browser url="daftar.example" className="d-fade mx-auto w-[1500px]">
          {s === 0 ? (
            <JournalPage part="hero" marks={{ navlist: "Unordered list", cta: "Unordered list" }} />
          ) : (
            <JournalPage part="footer" marks={{ social: "Unordered list", links: "Unordered list" }} />
          )}
        </Browser>
      </Slide>
    ),
  },
  /* 72 */
  {
    title: "Comments",
    steps: 1,
    render: (_s, n) => (
      <Section
        n={n}
        num="02"
        kicker="HTML text"
        title="Comments"
        items={["The purpose of comments", "Comment syntax"]}
        icon={<Type className="h-[52px] w-[52px]" />}
      />
    ),
  },
  /* 73 */
  {
    title: "What are comments?",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Notes in code" lead="Notes inside an HTML document that are not displayed in the browser.">
          What are comments?
        </Title>
        <div className="d-fade mt-4 grid grid-cols-2 gap-10">
          {[
            [<Pencil key="a" className="h-[64px] w-[64px]" />, "Notes to self", "“To-do” placeholders, useful as reminders for future actions.", "<!-- Add the buttons here later -->"],
            [<FileText key="b" className="h-[64px] w-[64px]" />, "Documentation", "Explanatory notes for when you revisit your own code, or for others looking at it.", "<!-- Icons link to social media -->"],
          ].map(([icon, name, text, code]) => (
            <Card key={name as string} className="flex min-h-[470px] flex-col gap-5">
              <span className="text-[var(--d-red)]">{icon as ReactNode}</span>
              <div className="text-[46px] font-extrabold">{name as string}</div>
              <div className="text-[30px] leading-[1.4] text-[var(--d-muted)]">{text as string}</div>
              <div className="mt-auto">
                <Code lines={[code as string]} size={25} className="!rounded-2xl !px-6 !py-3" />
              </div>
            </Card>
          ))}
        </div>
      </Slide>
    ),
  },
  /* 74 */
  {
    title: "Comment syntax",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Syntax">Comment syntax</Title>
        <div className="d-fade mt-2">
          <Anatomy
            size={92}
            parts={[
              { text: "<!--", label: "Opening delimiter" },
              { text: " This is a comment ", label: "Comment text", kind: "text" },
              { text: "-->", label: "Closing delimiter" },
            ]}
          />
          <div className="mt-6 text-center text-[30px] font-semibold text-[var(--d-red)]">Not an HTML element</div>
          <div className="mt-10 flex items-center justify-center gap-16">
            {[
              ["Mac shortcut", "⌘ + /"],
              ["Windows shortcut", "Ctrl + /"],
            ].map(([os, keys]) => (
              <div key={os} className="flex items-center gap-6">
                <Keyboard className="h-[56px] w-[56px] text-[var(--d-red)]" />
                <div>
                  <div className="text-[24px] font-bold uppercase tracking-wider text-[var(--d-muted)]">{os}</div>
                  <div className="font-mono text-[44px] font-bold">{keys}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Slide>
    ),
  },
  /* 75 */
  {
    title: "Chrome DevTools",
    steps: 1,
    render: (_s, n) => (
      <Section
        n={n}
        num="02"
        kicker="HTML text"
        title="Chrome DevTools"
        items={["What are Chrome DevTools", "How to use Chrome DevTools"]}
        icon={<Wrench className="h-[52px] w-[52px]" />}
      />
    ),
  },
  /* 76 */
  {
    title: "What are Chrome DevTools?",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title
          kicker="Browser toolbox"
          lead="A set of web development tools built into the Chrome browser that lets developers inspect, debug and profile web apps."
        >
          What are Chrome DevTools?
        </Title>
        <div className="d-fade mt-2 grid grid-cols-3 gap-8">
          {[
            [<Code2 key="a" className="h-[64px] w-[64px]" />, "See the page’s underlying HTML and CSS"],
            [<Terminal key="b" className="h-[64px] w-[64px]" />, "View and interact with JavaScript"],
            [<Globe key="c" className="h-[64px] w-[64px]" />, "Information about network requests"],
          ].map(([icon, text]) => (
            <Card key={text as string} className="flex min-h-[320px] flex-col justify-between">
              <span className="text-[var(--d-red)]">{icon as ReactNode}</span>
              <div className="text-[38px] font-bold leading-[1.2]">{text as string}</div>
            </Card>
          ))}
        </div>
      </Slide>
    ),
  },
  /* 77 */
  {
    title: "Hyperlinks & attributes",
    steps: 1,
    render: (_s, n) => (
      <Section n={n} num="03" kicker="Module 03" title={<>Hyperlinks &amp; attributes</>} icon={<Link2 className="h-[52px] w-[52px]" />} />
    ),
  },
  /* 78 */
  {
    title: "File paths",
    steps: 1,
    render: (_s, n) => (
      <Section
        n={n}
        num="03"
        kicker="File paths, hyperlinks & attributes"
        title="File paths"
        items={["Text & graphical based computers", "Directory structure", "Absolute & relative file paths"]}
        icon={<Link2 className="h-[52px] w-[52px]" />}
      />
    ),
  },
  /* 79 */
  {
    title: "How computers have developed",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title kicker="A short history" lead="The way we interact with computers has changed a lot.">
          How computers have developed
        </Title>
        <div className="d-fade mt-6 flex items-center justify-center gap-12">
          <Card className="flex w-[480px] flex-col items-center gap-5 text-center">
            <Terminal className="h-[120px] w-[120px] text-[var(--d-red)]" />
            <div className="text-[44px] font-extrabold">Text-based</div>
          </Card>
          <div className="flex w-[300px] flex-col items-center">
            <span className="text-[30px] font-bold text-[var(--d-red)]">1970s – 80s</span>
            <div className="relative mt-3 h-[6px] w-full rounded bg-[var(--d-red)]">
              <span className="absolute -right-1 -top-[11px] h-0 w-0 border-y-[14px] border-l-[22px] border-y-transparent border-l-[var(--d-red)]" />
            </div>
          </div>
          <Card className="is-on flex w-[480px] flex-col items-center gap-5 text-center">
            <Monitor className="h-[120px] w-[120px] text-[var(--d-red)]" />
            <div className="text-[44px] font-extrabold">Graphical</div>
          </Card>
        </div>
      </Slide>
    ),
  },
  /* 80 */
  {
    title: "Text-based computers",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title kicker="Command line" lead="Users interacted with computers using text-based interfaces.">
          Text-based computers
        </Title>
        <div className="d-fade mx-auto w-[1300px]">
          <div className="d-code" style={{ fontSize: 30 }}>
            {["Welcome back, student.", "", "$ ls", "documents  music  notes.txt", "$ cd documents", "$ open report.txt"].map((l, i) => (
              <div key={i} className="d-cl">
                <span className="d-cl-text t-v">{l || " "}</span>
              </div>
            ))}
            <div className="d-cl mt-2">
              <span className="d-cl-text t-v">$ █</span>
              <span className="d-cl-tag">Command line</span>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* 81 */
  {
    title: "Graphical computers",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title kicker="Windows and icons" lead="Personal computers have a graphical user interface, which lets users visually interact with graphical elements.">
          Graphical computers
        </Title>
        <div className="d-fade mx-auto flex h-[470px] w-[1400px] items-center justify-between rounded-[28px] bg-gradient-to-br from-[#f2a19a] via-[#c64a47] to-[#5a1a1e] p-12 shadow-xl">
          <Mark label="Window" side="left">
            <div className="w-[860px] overflow-hidden rounded-2xl bg-white shadow-2xl">
              <div className="flex h-[44px] items-center gap-3 bg-[#f3ecea] px-5">
                <i className="h-[14px] w-[14px] rounded-full bg-[#d9cbc8]" />
                <i className="h-[14px] w-[14px] rounded-full bg-[#d9cbc8]" />
                <i className="h-[14px] w-[14px] rounded-full bg-[#d9cbc8]" />
                <span className="ml-4 text-[20px] text-[var(--d-muted)]">Documents</span>
              </div>
              <div className="grid grid-cols-[200px_1fr]">
                <div className="flex flex-col gap-3 bg-[#faf5f3] p-5">
                  {["Recent", "Desktop", "Documents", "Downloads"].map((t) => (
                    <span key={t} className="rounded-lg px-3 py-1 text-[22px] text-[var(--d-muted)]">{t}</span>
                  ))}
                </div>
                <div className="flex flex-col gap-3 p-5">
                  {["Fitness", "Languages", "Personal", "Work"].map((t) => (
                    <div key={t} className="flex items-center gap-3 border-b border-[var(--d-line)] pb-2 text-[24px]">
                      <Folder className="h-[26px] w-[26px] text-[var(--d-red-light)]" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Mark>
          <Mark label="Icons" side="left">
            <div className="flex flex-col gap-6 p-4">
              {["Documents", "Images", "Projects"].map((t) => (
                <div key={t} className="flex flex-col items-center gap-1 text-white">
                  <Folder className="h-[64px] w-[64px] fill-white/30" />
                  <span className="text-[22px]">{t}</span>
                </div>
              ))}
            </div>
          </Mark>
        </div>
      </Slide>
    ),
  },
  /* 82 */
  {
    title: "Directory structure",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title kicker="Folders" lead="A hierarchical structure that organises and stores files and directories.">
          Directory structure
        </Title>
        <div className="d-fade grid grid-cols-[1fr_620px] items-center gap-10">
          <Tree
            rows={[
              { name: "Computer", kind: "disk", depth: 0 },
              { name: "Users", kind: "folder", depth: 1 },
              { name: "student", kind: "folder", depth: 2 },
              { name: "Desktop", kind: "folder", depth: 3 },
              { name: "my-site", kind: "folder", depth: 4 },
              { name: "index.html", kind: "file", depth: 5 },
            ]}
          />
          <Notes
            items={[
              { n: "▲", title: "Root", text: "The top of the structure — everything lives inside it." },
              { n: "▢", title: "Folders", text: "Also called directories. They can hold files and other folders." },
            ]}
          />
        </div>
        <div className="d-pathline mt-6">{"> Computer / Users / student / Desktop / my-site / index.html"}</div>
      </Slide>
    ),
  },
  /* 83 */
  {
    title: "Absolute file paths",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title
          kicker="Starting from the top"
          lead="An absolute file path gives the location of a file or directory starting at the root directory."
        >
          Absolute file paths
        </Title>
        <div className="d-fade grid grid-cols-[1fr_620px] items-center gap-10">
          <Tree
            rows={[
              { name: "Computer", kind: "disk", depth: 0, mark: true },
              { name: "Users", kind: "folder", depth: 1 },
              { name: "student", kind: "folder", depth: 2 },
              { name: "Desktop", kind: "folder", depth: 3 },
              { name: "my-site", kind: "folder", depth: 4 },
              { name: "index.html", kind: "file", depth: 5 },
            ]}
          />
          <Callout>Most useful when navigating on a computer.</Callout>
        </div>
        <div className="d-pathline mt-6">{"> Computer/Users/student/Desktop/my-site/index.html"}</div>
      </Slide>
    ),
  },
  /* 84 */
  {
    title: "Relative file paths",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title
          kicker="Starting from here"
          lead="A relative file path gives the location of a file or directory in relation to your current working directory."
        >
          Relative file paths
        </Title>
        <div className="d-fade grid grid-cols-[1fr_680px] items-start gap-10">
          <Tree
            dense
            rows={[
              { name: "Computer", kind: "disk", depth: 0 },
              { name: "Users", kind: "folder", depth: 1 },
              { name: "student", kind: "folder", depth: 2 },
              { name: "Desktop", kind: "folder", depth: 3 },
              { name: "my-site", kind: "folder", depth: 4, mark: true },
              { name: "index.html", kind: "file", depth: 5 },
              { name: "about.html", kind: "file", depth: 5 },
              { name: "images", kind: "folder", depth: 5 },
              { name: "logo.png", kind: "file", depth: 6 },
              { name: "icon.png", kind: "file", depth: 6 },
            ]}
          />
          <div className="flex flex-col gap-6">
            <Notes items={[{ n: "★", title: "Current working directory", text: "my-site — where we are working right now." }]} />
            <Callout>Most useful in web development, where we often want the location of a file relative to where we are working.</Callout>
          </div>
        </div>
      </Slide>
    ),
  },
];

/** One entry per page of the deck, so slide URLs stay `?slide=1…84`. */
export const FRAMES = SLIDES.flatMap((slide, index) => Array.from({ length: slide.steps }, (_, step) => ({ slide: index, step })));
export const TOTAL_FRAMES = FRAMES.length;
void Pin;
void File;
