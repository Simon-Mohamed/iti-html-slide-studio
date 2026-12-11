import type { ReactNode } from "react";
import {
  AtSign,
  Boxes,
  Code2,
  File,
  Globe,
  Image as ImageIcon,
  Link2,
  Sigma,
  Type,
} from "lucide-react";
import { Browser, Callout, Code, Mark, Notes, Slide, Split, Title, Zoom } from "./parts";
import { Anatomy } from "./parts";
import { FlowArrow, ModuleOpener, PathBar, TopicDivider, Tree } from "./visuals";
import type { SlideDef } from "./slides";

const M3 = "03 · Hyperlinks & attributes";
const ROOT = "MacintoshHD/Users/student/Desktop/Quill";

const FILES: { rel: string; kind: "page" | "folder" }[] = [
  { rel: "index.html", kind: "page" },
  { rel: "register.html", kind: "page" },
  { rel: "images", kind: "folder" },
  { rel: "images/logo.png", kind: "page" },
  { rel: "images/icon.png", kind: "page" },
];

function NavMock({ stage }: { stage: number }) {
  const items = [
    { t: "Login", href: "login", id: "login-link" },
    { t: "Register", href: "register", id: "register-link" },
  ];
  return (
    <div className="flex items-center gap-8 rounded-full border border-border bg-white px-10 py-5 shadow-[0_24px_40px_-26px_color-mix(in_oklab,var(--primary)_50%,transparent)]">
      <span className="font-display text-[40px] font-extrabold text-primary">quill</span>
      <div className="ml-auto flex items-center gap-10">
        {items.map((i) => (
          <div key={i.t} className="flex flex-col items-center gap-1">
            <span
              className={`text-[30px] font-semibold ${stage >= 1 ? "text-primary underline decoration-[3px] underline-offset-[6px]" : "text-foreground"}`}
            >
              {i.t}
            </span>
            <span
              className="slide-mono text-[18px] font-bold text-primary transition-opacity"
              style={{ opacity: stage >= 2 ? 1 : 0 }}
            >
              #{i.id}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SeminarPage({ linked }: { linked: boolean }) {
  return (
    <div className="relative w-[760px] bg-white" style={{ height: 600 }}>
      <div className="px-12 pt-10">
        <div className="mp-nav !mb-6 !gap-6 !text-[20px]">
          <b className="!text-[28px]">quill</b>
          <span>Login</span>
          <em>Register</em>
        </div>
        <div className="text-center">
          <h1 className="mp-h1 !text-[38px]">Mindful living for the digital world</h1>
          <div className="mt-5 flex justify-center">
            <Mark label="a href" side="right">
              <span className="mp-btn !text-[22px]">Book now</span>
            </Mark>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-12 top-[230px] flex flex-col gap-4">
        {[90, 70, 80].map((w, i) => (
          <span
            key={i}
            className="block h-[14px] rounded-full bg-muted"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
      <div className="absolute inset-x-12 top-[420px]">
        <Mark label="id" side="right">
          <h2 className="mp-h2 !text-[34px] !text-left">Scheduled seminars.</h2>
        </Mark>
        <div className="mt-6 flex flex-col gap-3">
          {[85, 60].map((w, i) => (
            <span
              key={i}
              className="block h-[12px] rounded-full bg-muted"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      </div>
      {linked && (
        <svg
          className="pointer-events-none absolute inset-0"
          width="760"
          height="600"
          viewBox="0 0 760 600"
          fill="none"
        >
          <path
            d="M 470 168 C 700 190, 735 360, 560 428"
            stroke="var(--primary)"
            strokeWidth="6"
            strokeDasharray="14 12"
            strokeLinecap="round"
            style={{ animation: "dash 1.2s linear infinite" }}
          />
          <path
            d="M 548 412 L 566 430 L 542 436"
            stroke="var(--primary)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

export const PART2_LINKS: SlideDef[] = [
  /* P2-1 — Part 2 title (red) */
  {
    title: "HTML — Part 2",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="red" n={n} module="Information Technology Institute · Menoufia">
        <div className="rise flex h-full flex-col justify-center">
          <div className="slide-kicker opacity-80">HTML · Web development course</div>
          <h1 className="slide-title-lg mt-4 !text-[330px] !leading-[0.9]">
            Part <span className="opacity-40">2</span>
          </h1>
          <div className="mt-12 flex flex-wrap gap-4">
            {["File paths & links", "Images", "Forms"].map((t) => (
              <span
                key={t}
                className="slide-body rounded-full bg-white px-9 py-3 font-bold text-primary-deep shadow-[0_18px_30px_-16px_rgba(0,0,0,.5)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Slide>
    ),
  },
  /* P2-2 — course map, with progress */
  {
    title: "Course map — Part 2",
    steps: 1,
    render: (_s, n) => {
      const topics: [ReactNode, string, string, "done" | "now" | "next"][] = [
        [<Code2 key="a" className="h-[44px] w-[44px]" />, "01", "Introduction to HTML", "done"],
        [<Type key="b" className="h-[44px] w-[44px]" />, "02", "HTML text", "done"],
        [<Link2 key="c" className="h-[44px] w-[44px]" />, "03", "Hyperlinks & attributes", "now"],
        [
          <ImageIcon key="d" className="h-[44px] w-[44px]" />,
          "04",
          "Self-closing tags & images",
          "now",
        ],
        [<AtSign key="e" className="h-[44px] w-[44px]" />, "05", "HTML forms", "now"],
        [
          <Boxes key="f" className="h-[44px] w-[44px]" />,
          "06",
          "Containers & semantic HTML",
          "next",
        ],
        [<Sigma key="g" className="h-[44px] w-[44px]" />, "07", "Scientific HTML", "next"],
      ];
      return (
        <Slide n={n} module="Course map">
          <Title kicker="Where we are" size="md">
            Picking up from topic 03
          </Title>
          <div className="rise mt-12 grid grid-cols-7 gap-3">
            {topics.map(([icon, num, label, st]) => (
              <div key={num} className="flex flex-col">
                <div
                  className={`flex h-[130px] items-center justify-between px-6 ${
                    st === "now"
                      ? "rounded-[44px_12px_12px_12px] bg-[image:var(--gradient-red)] text-white shadow-[0_28px_40px_-22px_var(--primary)]"
                      : st === "done"
                        ? "rounded-[44px_12px_12px_12px] bg-ink text-white/80"
                        : "rounded-[44px_12px_12px_12px] border-[3px] border-dashed border-border text-muted-foreground"
                  }`}
                >
                  <span className="slide-mono text-[40px] font-bold">{num}</span>
                  {icon}
                </div>
                <div
                  className={`mt-5 font-display text-[30px] font-bold leading-[1.15] ${st === "next" ? "text-muted-foreground" : ""}`}
                >
                  {label}
                </div>
                <div
                  className={`slide-kicker mt-3 !text-[16px] ${st === "now" ? "text-primary" : "kicker-muted"}`}
                >
                  {st === "done" ? "Part 1" : st === "now" ? "This part" : "Coming next"}
                </div>
              </div>
            ))}
          </div>
          <Callout className="mt-14 !text-[30px]">
            Topic 03 continues with real files — then we cover images and forms.
          </Callout>
        </Slide>
      );
    },
  },
  /* P2-3 — the Quill project */
  {
    title: "The Quill project",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Split
          asideWidth={600}
          aside={
            <div>
              <Title
                kicker="File paths in practice"
                size="md"
                lead="Two pages and an images folder. Every path in this part starts from here."
              >
                The Quill project
              </Title>
            </div>
          }
        >
          <div className="slide-card fade-in px-14 py-12">
            <Tree
              rows={[
                { name: "Quill", kind: "folder", depth: 0, mark: true },
                { name: "index.html", kind: "file", depth: 1 },
                { name: "register.html", kind: "file", depth: 1 },
                { name: "images", kind: "folder", depth: 1 },
                { name: "logo.png", kind: "file", depth: 2 },
                { name: "icon.png", kind: "file", depth: 2 },
              ]}
            />
            <div className="slide-kicker mt-8 text-primary">Current working directory</div>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* P2-4/5 — relative vs absolute */
  {
    title: "Relative and absolute paths",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M3}>
        <Title kicker="One file, two addresses" size="md">
          Relative and absolute paths
        </Title>
        <div className="mt-8 grid grid-cols-[400px_90px_1fr] items-center gap-y-4">
          <div className="slide-kicker text-primary">Relative · from Quill</div>
          <div />
          <div
            className="slide-kicker kicker-muted transition-opacity"
            style={{ opacity: s >= 1 ? 1 : 0 }}
          >
            Absolute · from the root
          </div>
          {FILES.map((f) => (
            <div key={f.rel} className="contents">
              <div className="fade-in">
                <span className="slide-mono inline-flex items-center gap-3 rounded-full bg-[image:var(--gradient-red)] px-8 py-3 text-[32px] font-bold text-white shadow-[0_14px_26px_-14px_var(--primary)]">
                  {f.rel}
                </span>
              </div>
              <div
                className="flex justify-center transition-opacity"
                style={{ opacity: s >= 1 ? 1 : 0 }}
              >
                <FlowArrow />
              </div>
              <div className="transition-opacity duration-500" style={{ opacity: s >= 1 ? 1 : 0 }}>
                <div className="slide-prompt slide-mono !rounded-[30px_12px_12px_12px] px-8 py-3 text-[26px] font-semibold">
                  <span style={{ color: "color-mix(in oklab, var(--primary) 70%, white)" }}>
                    {ROOT}/
                  </span>
                  {f.rel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  /* P2-6 — Hyperlinks divider (ink) */
  {
    title: "Hyperlinks",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="File paths, hyperlinks & attributes"
        title="Hyperlinks"
        items={[
          "The anchor tag",
          "External and internal links",
          "Links in a navigation list",
          "The id attribute",
        ]}
        icon={<Link2 />}
      />
    ),
  },
  /* P2-7..9 — the anchor tag */
  {
    title: "The anchor tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M3}>
        {s < 2 ? (
          <div className="flex h-full flex-col">
            <Title
              kicker="Syntax"
              size="md"
              lead={
                s === 0
                  ? "The anchor tag turns text into a link to somewhere else."
                  : "The href attribute says where the link goes."
              }
            >
              The anchor tag
            </Title>
            <div className="fade-in flex flex-1 items-center" key={s}>
              {s === 0 ? (
                <Anatomy
                  size={118}
                  parts={[
                    { text: "<a>", label: "Opening tag" },
                    { text: " Link text ", label: "Clickable content", at: "below", kind: "text" },
                    { text: "</a>", label: "Closing tag" },
                  ]}
                />
              ) : (
                <Anatomy
                  size={78}
                  parts={[
                    { text: "<a", label: "Tag name", at: "below" },
                    { text: " href", label: "Attribute name" },
                    { text: "=", label: "Equals", at: "below" },
                    { text: '"register"', label: "Attribute value" },
                    { text: ">", label: "", at: "below" },
                    { text: "Get Started", label: "Link text", at: "below", kind: "text" },
                    { text: "</a>", label: "Closing tag" },
                  ]}
                />
              )}
            </div>
          </div>
        ) : (
          <Split
            asideWidth={460}
            gap={50}
            aside={
              <div>
                <Title
                  kicker="Result"
                  size="sm"
                  lead="The browser shows the link text — and the address when you hover."
                >
                  The anchor tag
                </Title>
              </div>
            }
          >
            <div className="fade-in">
              <Code
                lines={['<a href="https://www.facebook.com/quillapp">Facebook Page</a>']}
                size={27}
                className="mb-8"
              />
              <Zoom z={1.1} width={1000}>
                <Browser url="quill/index.html">
                  <div className="mp relative" style={{ minHeight: 330 }}>
                    <div className="mp-nav">
                      <b>quill</b>
                      <span>Login</span>
                      <em>Register</em>
                    </div>
                    <h1 className="mp-h1 !text-[46px]">Mindful living for the digital world</h1>
                    <div className="mt-8 flex justify-center">
                      <Mark label="Link" side="right">
                        <span className="text-[34px] font-semibold text-primary underline decoration-[3px] underline-offset-[7px]">
                          Facebook Page
                        </span>
                      </Mark>
                    </div>
                    <div className="absolute bottom-0 left-0 rounded-tr-xl border border-border bg-secondary px-4 py-1 font-mono text-[18px] text-muted-foreground">
                      https://www.facebook.com/quillapp
                    </div>
                  </div>
                </Browser>
              </Zoom>
            </div>
          </Split>
        )}
      </Slide>
    ),
  },
  /* P2-10 — external vs internal */
  {
    title: "External and internal links",
    steps: 1,
    render: (_s, n) => {
      const rows: { icon: ReactNode; name: string; text: string; code: string; on: boolean }[] = [
        {
          icon: <Globe className="h-[72px] w-[72px]" />,
          name: "External link",
          text: "Full web address (URL) of another site",
          code: '<a href="https://www.facebook.com/quillapp">Facebook Page</a>',
          on: false,
        },
        {
          icon: <File className="h-[72px] w-[72px]" />,
          name: "Internal link",
          text: "Path to a page in your own site",
          code: '<a href="register">Get Started</a>',
          on: true,
        },
      ];
      return (
        <Slide n={n} module={M3}>
          <Title kicker="Where does it point?" size="md">
            External and internal links
          </Title>
          <div className="rise mt-8 flex flex-col gap-7">
            {rows.map((r) => (
              <div
                key={r.name}
                className={`grid grid-cols-[360px_1fr] items-center gap-8 px-12 py-8 ${
                  r.on
                    ? "rounded-[90px_28px_28px_28px] bg-[image:var(--gradient-red)] text-white shadow-[0_40px_60px_-30px_var(--primary)]"
                    : "slide-card !rounded-[28px_90px_28px_28px]"
                }`}
              >
                <div className="flex items-center gap-6">
                  <span className={r.on ? "text-white" : "text-primary"}>{r.icon}</span>
                  <div>
                    <div className="slide-display text-[44px] font-extrabold leading-none">
                      {r.name}
                    </div>
                    <div className="mt-2 text-[24px] leading-[1.25] opacity-80">{r.text}</div>
                  </div>
                </div>
                <Code lines={[r.code]} size={25} className="!rounded-[40px_16px_16px_16px] !py-6" />
              </div>
            ))}
          </div>
        </Slide>
      );
    },
  },
  /* P2-11..13 — links in a navigation list (ink) */
  {
    title: "Links in a navigation list",
    steps: 3,
    render: (s, n) => {
      const li = (t: string, href: string, id: string) =>
        s === 0
          ? `  <li>${t}</li>`
          : s === 1
            ? `  <li><a href="${href}">${t}</a></li>`
            : `  <li><a href="${href}" id="${id}">${t}</a></li>`;
      const captions = [
        "A list holds the menu items.",
        "Each item becomes a link.",
        "An id gives each link its own unique name.",
      ];
      return (
        <Slide tone="ink" n={n} module={M3}>
          <Title kicker="Putting it together" size="md">
            Links in a navigation list
          </Title>
          <div className="mt-8 grid grid-cols-[1230px_1fr] items-center gap-12">
            <div>
              <Code
                lines={[
                  '<ul id="navigation">',
                  li("Login", "login", "login-link"),
                  li("Register", "register", "register-link"),
                  "</ul>",
                ]}
                size={30}
                guides
              />
              <div className="mt-8">
                <NavMock stage={s} />
              </div>
            </div>
            <div className="fade-in" key={s}>
              <Callout>{captions[s]}</Callout>
            </div>
          </div>
        </Slide>
      );
    },
  },
  /* P2-14 — the id attribute */
  {
    title: "The id attribute",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title kicker="Attributes" size="md" lead="An id names one element so we can point to it.">
          The id attribute
        </Title>
        <div className="rise mt-8">
          <Code
            size={29}
            lines={[
              '<h1 id="main-title">Mindful living for the digital world</h1>',
              '<h2 id="how-it-works">Finally, a simple and easy to use journal app</h2>',
              '<h2 id="seminars">Scheduled seminars.</h2>',
            ]}
          />
          <div className="mt-10 grid grid-cols-3 gap-8">
            <Notes
              compact
              items={[
                { n: 1, title: "Unique", text: "One id belongs to one element on the page." },
              ]}
            />
            <Notes
              compact
              items={[
                {
                  n: 2,
                  title: "Lower case",
                  text: "Words are separated by hyphens: how-it-works.",
                },
              ]}
            />
            <Notes
              compact
              items={[
                { n: 3, title: "A target", text: 'A link can point to it with href="#seminars".' },
              ]}
            />
          </div>
        </div>
      </Slide>
    ),
  },
  /* P2-15..17 — jumping within a page */
  {
    title: "Linking to an id",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M3}>
        <Split
          asideWidth={820}
          gap={60}
          align="start"
          aside={
            <div>
              <Title kicker="Jump within a page" size="md">
                Linking to an id
              </Title>
              <div className="mt-8 flex flex-col gap-6">
                <div
                  className="transition-opacity duration-300"
                  style={{ opacity: s === 1 ? 0.35 : 1 }}
                >
                  <div className="slide-kicker mb-2 text-primary">1 · The link</div>
                  <Code
                    lines={['<a href="#seminars">Book now</a>']}
                    size={30}
                    hl={s === 0 || s === 2 ? [0] : []}
                  />
                </div>
                <div
                  className="transition-opacity duration-300"
                  style={{ opacity: s === 0 ? 0.35 : 1 }}
                >
                  <div className="slide-kicker mb-2 text-primary">2 · The target</div>
                  <Code
                    lines={['<h2 id="seminars">Scheduled seminars.</h2>']}
                    size={30}
                    hl={s >= 1 ? [0] : []}
                  />
                </div>
                <Callout className="!text-[30px]">
                  {s === 0
                    ? "A # followed by an id means: this page, that element."
                    : s === 1
                      ? "The id marks where the link should land."
                      : "Click “Book now” and the page jumps to Scheduled seminars."}
                </Callout>
              </div>
            </div>
          }
        >
          <div className="flex justify-end">
            <Browser url="quill/index.html">
              <SeminarPage linked={s === 2} />
            </Browser>
          </div>
        </Split>
      </Slide>
    ),
  },
];

export { ModuleOpener, PathBar };
