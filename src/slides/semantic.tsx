import type { CSSProperties, ReactNode } from "react";
import { Image as ImageIcon } from "lucide-react";

/** Colour per region type (used by the semantic-HTML diagrams). */
export const C = {
  struct: "oklch(0.55 0.2 25)",
  nav: "oklch(0.58 0.16 245)",
  article: "oklch(0.68 0.16 70)",
  aside: "oklch(0.55 0.2 305)",
  section: "oklch(0.58 0.16 150)",
  div: "oklch(0.5 0.2 285)",
  span: "oklch(0.55 0.2 25)",
} as const;

/** A labelled, tinted outline that can be switched on without moving anything. */
export function Rg({
  tag,
  c,
  on = true,
  fs = 22,
  w = 4,
  children,
  className = "",
  style,
  inline = false,
  lpos = "in",
}: {
  tag?: string;
  c: string;
  on?: boolean;
  fs?: number;
  w?: number;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  inline?: boolean;
  lpos?: "in" | "left";
}) {
  const Tag = inline ? "span" : "div";
  return (
    <Tag
      className={`relative transition-all duration-500 ${className}`}
      style={{
        boxShadow: `inset 0 0 0 ${w}px ${on ? c : "transparent"}`,
        background: on ? `color-mix(in oklab, ${c} 11%, transparent)` : "transparent",
        ...style,
      }}
    >
      {tag && (
        <span
          className="slide-mono pointer-events-none absolute font-bold transition-opacity duration-500"
          style={
            lpos === "left"
              ? {
                  right: "100%",
                  marginRight: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: fs,
                  color: c,
                  opacity: on ? 1 : 0,
                  zIndex: 3,
                  lineHeight: 1.1,
                }
              : {
                  left: 14,
                  top: 8,
                  fontSize: fs,
                  color: c,
                  opacity: on ? 1 : 0,
                  zIndex: 3,
                  lineHeight: 1.1,
                }
          }
        >
          {tag}
        </span>
      )}
      {children}
    </Tag>
  );
}

function Img({ s = 54 }: { s?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-md border-2 border-[#222] bg-white text-[#222]"
      style={{ width: s, height: s }}
    >
      <ImageIcon style={{ width: s * 0.6, height: s * 0.6 }} />
    </span>
  );
}

const wf = "border-2 border-[#2a2a2a] bg-white/80 text-[#1c1c1c]";

/** Page wireframe: 0 plain, 1 body, 2 + header/main/footer, 3 + nav/article/aside/section. */
export function Wire({ s }: { s: number }) {
  return (
    <Rg
      tag="<body>"
      c={C.struct}
      on={s >= 1}
      w={5}
      fs={26}
      className="flex flex-col gap-3 bg-white p-3 pt-11"
      style={{ width: 900, height: 790 }}
    >
      <Rg tag="<header>" c={C.struct} on={s >= 2} className="px-3 pb-2 pt-9">
        <Rg
          tag="<nav>"
          c={C.nav}
          on={s >= 3}
          className={`${wf} flex items-center gap-10 px-5 py-3 pt-9 text-[24px] font-semibold`}
        >
          <b className="mr-auto text-[28px]">LOGO</b>
          <span>Topics</span>
          <span>Styles</span>
          <span>Trends</span>
          <span>Resources</span>
        </Rg>
        <div className="mt-2 text-[28px] font-bold text-[#1c1c1c]">
          Studio Notes — a design journal
        </div>
      </Rg>
      <Rg
        tag="<main>"
        c={C.struct}
        on={s >= 2}
        className="flex flex-1 flex-col gap-2 px-3 pb-3 pt-9"
      >
        <div className="grid grid-cols-[1fr_250px] gap-3">
          <Rg
            tag="<article>"
            c={C.article}
            on={s >= 3}
            className={`${wf} flex items-center gap-4 p-4 pt-9`}
          >
            <Img s={84} />
            <div>
              <div className="text-[26px] font-bold">Colour in interfaces</div>
              <div className="text-[20px] leading-tight">
                A deep dive into the effect of simple choices
              </div>
            </div>
          </Rg>
          <Rg
            tag="<aside>"
            c={C.aside}
            on={s >= 3}
            className={`${wf} flex flex-col items-center justify-center gap-2 p-3 pt-9 text-center`}
          >
            <div className="text-[19px] font-bold">FREE TRIAL</div>
            <div className="rounded border-2 border-[#222] px-4 py-1 text-[20px] font-bold">
              Claim now
            </div>
          </Rg>
        </div>
        <Rg tag="<section>" c={C.section} on={s >= 3} className={`${wf} px-3 pb-2 pt-8`}>
          <div className="mb-1 text-center text-[22px] font-bold">Browse by topic</div>
          <div className="flex justify-around text-[19px] font-bold">
            {["Health", "Finance", "Education", "Travel"].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <Img s={38} />
                {t}
              </span>
            ))}
          </div>
        </Rg>
        <Rg tag="<section>" c={C.section} on={s >= 3} className={`${wf} px-3 pb-2 pt-8`}>
          <div className="mb-1 text-center text-[22px] font-bold">Testimonials</div>
          <div className="flex justify-around gap-4 text-[18px] italic">
            {["“My go-to resource for design tips”", "“Insights with real examples”"].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <Img s={38} />
                {t}
              </span>
            ))}
          </div>
        </Rg>
      </Rg>
      <Rg
        tag="<footer>"
        c={C.struct}
        on={s >= 2}
        className="flex items-center justify-between px-6 pb-3 pt-9 text-[22px] font-semibold text-[#1c1c1c]"
      >
        <b className="text-[26px]">LOGO</b>
        <span>hello@studionotes.dev</span>
        <span className="flex gap-2">
          <Img s={36} />
          <Img s={36} />
          <Img s={36} />
        </span>
      </Rg>
    </Rg>
  );
}

/** Abstract page skeleton. */
export function Skeleton({ v }: { v: "full" | "side" | "simple" }) {
  const box = "flex items-center justify-center font-bold slide-mono text-[26px]";
  const sec = (k: string) => (
    <Rg key={k} tag="" c={C.section} className={`${box} flex-1`} style={{ color: C.section }}>
      {"<section>"}
    </Rg>
  );
  return (
    <Rg
      tag="<body>"
      c={C.struct}
      w={5}
      fs={26}
      className="flex flex-col gap-4 p-4 pt-12"
      style={{ width: 900, height: 790 }}
    >
      <Rg tag="<header>" c={C.struct} className="px-4 pb-4 pt-10" style={{ height: 190 }}>
        <Rg c={C.nav} className={`${box} h-full`} style={{ color: C.nav }}>
          {"<nav>"}
        </Rg>
      </Rg>
      <Rg tag="<main>" c={C.struct} className="flex flex-1 gap-3 px-4 pb-4 pt-10">
        {v === "full" && (
          <div className="flex flex-1 flex-col gap-3">
            <div className="grid flex-1 grid-cols-[1fr_230px] gap-3">
              <Rg c={C.article} className={box} style={{ color: C.article }}>
                {"<article>"}
              </Rg>
              <Rg c={C.aside} className={box} style={{ color: C.aside }}>
                {"<aside>"}
              </Rg>
            </div>
            {sec("a")}
            {sec("b")}
          </div>
        )}
        {v === "side" && (
          <>
            <div className="flex flex-1 flex-col gap-3">
              {sec("a")}
              {sec("b")}
              {sec("c")}
            </div>
            <Rg c={C.nav} className={`${box} w-[210px]`} style={{ color: C.nav }}>
              {"<nav>"}
            </Rg>
          </>
        )}
        {v === "simple" && (
          <div className="flex flex-1 flex-col gap-3">
            {sec("a")}
            {sec("b")}
            {sec("c")}
          </div>
        )}
      </Rg>
      <Rg tag="<footer>" c={C.struct} className="px-4" style={{ height: 120 }} />
    </Rg>
  );
}

export type QMark = { tag: string; c: string };
export type QMarks = Partial<
  Record<
    | "header"
    | "nav"
    | "hero"
    | "main"
    | "features"
    | "f1"
    | "f2"
    | "f3"
    | "cta"
    | "footer"
    | "sp1"
    | "sp2",
    QMark
  >
>;

function QRg({
  k,
  m,
  className = "",
  children,
  inline = false,
}: {
  k: keyof QMarks;
  m: QMarks;
  className?: string;
  children?: ReactNode;
  inline?: boolean;
}) {
  const v = m[k];
  return (
    <Rg
      tag={v?.tag ?? ""}
      c={v?.c ?? "transparent"}
      on={!!v}
      w={7}
      fs={38}
      className={className}
      inline={inline}
    >
      {children}
    </Rg>
  );
}

function Row({
  flip,
  title,
  text,
  k,
  m,
}: {
  flip?: boolean;
  title: string;
  text: string;
  k: "f1" | "f2" | "f3";
  m: QMarks;
}) {
  return (
    <QRg k={k} m={m} className="px-14 pb-5 pt-14">
      <div className={`flex items-center gap-20 ${flip ? "flex-row-reverse" : ""}`}>
        <div className="flex-1 text-left">
          <h3 className="mp-h3 !text-[44px] !text-[oklch(0.2_0.01_20)]">{title}</h3>
          <p className="mp-p mt-3 !text-[28px]">{text}</p>
        </div>
        <div className="mp-phone !h-[200px] !w-[130px] shrink-0">
          <span />
          <span />
          <span />
        </div>
      </div>
    </QRg>
  );
}

/** The whole Quill landing page, authored at 1500px wide. */
export function QuillPage({ m }: { m: QMarks }) {
  return (
    <div className="mp !p-0" style={{ width: 1500 }}>
      <QRg k="header" m={m} className="px-10 pb-10 pt-16">
        <QRg k="nav" m={m} className="px-10 pb-5 pt-14">
          <div className="mp-nav !mb-0 !text-[28px]">
            <b className="!text-[44px]">Quill</b>
            <span className="rounded-xl border-2 border-border px-8 py-2">Login</span>
            <em>Register</em>
          </div>
        </QRg>
        <QRg k="hero" m={m} className="mt-6 px-10 pb-20 pt-24">
          <div className="mp-center !gap-8">
            <h1 className="mp-h1 !text-[84px]">
              <QRg k="sp1" m={m} inline className="mp-hl !px-4">
                Mindful living
              </QRg>{" "}
              for the digital world
            </h1>
            <p className="mp-p !text-[32px]">
              The ultimate bullet journal app to document, reflect, and embrace your personal
              journey.
            </p>
            <div className="flex gap-6">
              <span className="mp-btn !text-[30px] !px-10 !py-3">Get Started</span>
              <span className="rounded-xl border-2 border-primary px-10 py-3 text-[30px] font-bold text-primary">
                Learn More
              </span>
            </div>
          </div>
        </QRg>
      </QRg>
      <QRg k="main" m={m} className="mt-10 px-10 pb-10 pt-16">
        <QRg k="features" m={m} className="px-6 pb-8 pt-16">
          <h2 className="mp-h2 mb-8 text-center !text-[60px]">
            Finally, a{" "}
            <QRg k="sp2" m={m} inline className="mp-hl2 !px-4">
              simple and easy
            </QRg>{" "}
            to use journal app
          </h2>
          <div className="flex flex-col gap-6">
            <Row
              k="f1"
              m={m}
              title="Write all your journals in a few clicks"
              text="Say goodbye to pen and paper and hello to effortless journaling."
            />
            <Row
              k="f2"
              m={m}
              flip
              title="Beautifully displayed and neatly organised"
              text="Not just words on a screen — your journals stay tidy."
            />
            <Row
              k="f3"
              m={m}
              title="Create and reflect from anywhere"
              text="At home or exploring the world, write and reflect on the go."
            />
          </div>
        </QRg>
        <QRg k="cta" m={m} className="mt-8 px-10 pb-12 pt-20">
          <div className="mp-cta !gap-8 !py-20">
            <h2 className="mp-h2 is-white !text-[64px]">Get Started Now</h2>
            <span className="mp-btn is-light !text-[30px] !px-12 !py-3">Get Started</span>
          </div>
        </QRg>
      </QRg>
      <QRg k="footer" m={m} className="mt-10 px-10 pb-12 pt-20">
        <div className="mp-center mp-foot !gap-6">
          <b className="!text-[48px]">Quill</b>
          <div className="mp-social">
            {[0, 1, 2, 3].map((i) => (
              <i key={i} style={{ height: 44, width: 44 }} />
            ))}
          </div>
          <div className="mp-links !text-[30px]">
            <span>Home</span>
            <span>Login</span>
            <span>Register</span>
          </div>
          <small className="!text-[24px]">Made with care at ITI</small>
        </div>
      </QRg>
    </div>
  );
}
