import type { CSSProperties, ReactNode } from "react";
import logo from "@/assets/logo.png";
import pattern from "@/assets/pattern.png";

export type Tone = "light" | "red" | "ink";

/**
 * 1920 × 1080 slide canvas — the ITI chrome (kicker, logo, pattern, tagline)
 * ported from the ITI Generative AI deck. Every slide is wrapped in this.
 */
export function Slide({
  tone = "light",
  module,
  n,
  children,
}: {
  tone?: Tone;
  module?: string | undefined;
  n: number;
  children: ReactNode;
}) {
  const cls = tone === "red" ? "slide-red" : tone === "ink" ? "slide-ink" : "";
  return (
    <div className={`slide-content ${cls}`}>
      {tone === "light" ? (
        <>
          <img
            src={pattern}
            alt=""
            className="absolute -right-[40px] bottom-[60px] h-[360px] w-[260px] object-cover opacity-[0.12]"
          />
          <div className="slide-tagline absolute bottom-0 left-1/2 flex h-[54px] w-[1200px] -translate-x-1/2 items-center justify-center text-[20px]">
            People Develop Countries … We Develop P.E.O.P.L.E.
          </div>
        </>
      ) : (
        <img
          src={pattern}
          alt=""
          className="absolute bottom-0 left-0 h-[70px] w-full object-cover opacity-90"
        />
      )}
      <div className="absolute inset-x-[110px] top-[56px] z-10 flex items-center justify-between">
        <span className={`slide-kicker ${tone === "light" ? "text-primary" : "opacity-80"}`}>
          {module}
        </span>
        {tone === "light" ? (
          <span className="flex h-[64px] items-center rounded-[32px_12px_32px_12px] bg-primary px-7 shadow-[0_14px_30px_-12px_var(--primary)]">
            <img src={logo} alt="ITI" className="h-[40px]" />
          </span>
        ) : (
          <img src={logo} alt="ITI" className="h-[56px]" />
        )}
      </div>
      <div className="absolute inset-x-[110px] bottom-[100px] top-[150px]">{children}</div>
      <div
        className={`slide-chrome slide-mono absolute right-[110px] ${tone === "light" ? "text-muted-foreground" : "opacity-70"}`}
        style={{ bottom: tone === "light" ? 70 : 96 }}
      >
        HTML Course · ITI Menoufia · {String(n).padStart(2, "0")}
      </div>
    </div>
  );
}

/** Kicker + red display title + gradient bar (+ optional lead). */
export function Title({
  kicker,
  children,
  lead,
  size = "lg",
  className = "",
}: {
  kicker?: string | undefined;
  children: ReactNode;
  lead?: ReactNode;
  size?: "lg" | "md" | "sm";
  className?: string;
}) {
  return (
    <div className={className}>
      {kicker && <div className="slide-kicker kicker-muted mb-5">{kicker}</div>}
      <h2 className={`slide-title ${size === "md" ? "is-md" : size === "sm" ? "is-sm" : ""}`}>
        {children}
      </h2>
      <div className="title-bar" />
      {lead && <p className={`lead mt-8 ${size === "sm" ? "!text-[32px]" : ""}`}>{lead}</p>}
    </div>
  );
}

/** Two-column composition: text/aside on one side, the visual on the other. */
export function Split({
  aside,
  children,
  asideWidth = 640,
  reverse = false,
  align = "center",
  gap = 70,
}: {
  aside: ReactNode;
  children: ReactNode;
  asideWidth?: number;
  reverse?: boolean;
  align?: "center" | "start" | "end";
  gap?: number;
}) {
  const alignCls =
    align === "start" ? "items-start" : align === "end" ? "items-end" : "items-center";
  return (
    <div
      className={`grid h-full ${alignCls}`}
      style={{
        gridTemplateColumns: reverse ? `1fr ${asideWidth}px` : `${asideWidth}px 1fr`,
        columnGap: gap,
      }}
    >
      {reverse ? (
        <>
          <div className="min-w-0">{children}</div>
          <div className="min-w-0">{aside}</div>
        </>
      ) : (
        <>
          <div className="min-w-0">{aside}</div>
          <div className="min-w-0">{children}</div>
        </>
      )}
    </div>
  );
}

/** Scales a mock that was authored at a larger size, keeping layout flow. */
export function Zoom({
  z,
  width,
  children,
  style,
}: {
  z: number;
  width: number;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div style={{ width: width * z, ...style }}>
      <div style={{ width, zoom: z }}>{children}</div>
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`slide-card p-10 ${className}`}>{children}</div>;
}

export function Tag({ children, solid = false }: { children: ReactNode; solid?: boolean }) {
  return <span className={`pill ${solid ? "is-solid" : ""}`}>{children}</span>;
}

export function Pin({ n }: { n: number | string }) {
  return (
    <span className="inline-flex h-[52px] w-[52px] flex-none items-center justify-center rounded-[26px_10px_26px_10px] bg-primary font-mono text-[26px] font-bold text-white shadow-[0_12px_24px_-10px_var(--primary)]">
      {n}
    </span>
  );
}

/** Numbered explanations that sit beside a code sample. */
export function Notes({
  items,
  compact = false,
}: {
  items: { n: number | string; title?: string; text: ReactNode }[];
  compact?: boolean;
}) {
  return (
    <div className={`flex flex-col ${compact ? "gap-5" : "gap-8"}`}>
      {items.map((it) => (
        <div key={String(it.n) + String(it.title)} className="flex items-start gap-6">
          <Pin n={it.n} />
          <div>
            {it.title && (
              <div className={`font-mono font-bold ${compact ? "text-[28px]" : "text-[32px]"}`}>
                {it.title}
              </div>
            )}
            <div
              className={`mt-1 leading-[1.3] opacity-75 ${compact ? "text-[23px]" : "text-[28px]"}`}
            >
              {it.text}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Statement that explains a diagram or example. */
export function Callout({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`callout ${className}`}>{children}</p>;
}

/* ---------- Code ---------- */

function attrs(src: string, key: string) {
  const out: ReactNode[] = [];
  const re = /(\s+)([\w:-]+)(?:(=)("[^"]*"))?/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    out.push(
      <span key={`${key}-a${i++}`}>
        {m[1]}
        <span className="t-a">{m[2]}</span>
        {m[3] && <span className="t-b">=</span>}
        {m[4] && <span className="t-v">{m[4]}</span>}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < src.length) out.push(src.slice(last));
  return out;
}

function colorize(line: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(<!--[\s\S]*?-->)|(<(\/?)([!A-Za-z][\w!-]*)([^>]*?)(\/?)>)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    if (m[1]) {
      out.push(
        <span key={`${key}-${i++}`} className="t-c">
          {m[1]}
        </span>,
      );
    } else {
      out.push(
        <span key={`${key}-${i++}`}>
          <span className="t-b">{"<"}</span>
          <span className="t-b">{m[3]}</span>
          <span className="t-n">{m[4]}</span>
          {attrs(m[5] ?? "", `${key}-${i}`)}
          <span className="t-b">{m[6]}</span>
          <span className="t-b">{">"}</span>
        </span>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

export function Code({
  lines,
  dim = [],
  hl = [],
  tags = {},
  guides = false,
  size = 36,
  file,
  className = "",
}: {
  lines: string[];
  dim?: number[];
  hl?: number[];
  /** Short labels shown at the right edge of a line. */
  tags?: Record<number, string>;
  /** Draw indentation guides for leading spaces. */
  guides?: boolean;
  size?: number;
  /** File-name tab shown on the top edge of the panel. */
  file?: string;
  className?: string;
}) {
  return (
    <div className={`slide-prompt code relative ${className}`} style={{ fontSize: size }}>
      {file && <span className="code-file">{file}</span>}
      {lines.map((raw, i) => {
        const lead = raw.length - raw.trimStart().length;
        const body = raw.trimStart();
        return (
          <div
            key={i}
            className={`code-line${dim.includes(i) ? " code-dim" : ""}${hl.includes(i) ? " code-hl" : ""}`}
          >
            <span className="code-text">
              {guides
                ? Array.from({ length: Math.floor(lead / 2) }, (_, k) => (
                    <span key={k} className="code-guide" />
                  ))
                : " ".repeat(lead)}
              {colorize(body, `l${i}`)}
            </span>
            {tags[i] && <span className="code-tag">{tags[i]}</span>}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Tag anatomy ---------- */

export type AnatomyPart = {
  text: string;
  label?: string;
  /** "above" (default) or "below" the glyphs. */
  at?: "above" | "below";
  kind?: "code" | "text";
};

export function Anatomy({ parts, size = 110 }: { parts: AnatomyPart[]; size?: number }) {
  return (
    <div className="anat">
      {parts.map((p, i) => {
        const below = p.at === "below";
        return (
          <div key={i} className="anat-col">
            <div className="anat-lab anat-top">{!below && p.label}</div>
            <div className="anat-tick" style={{ opacity: !below && p.label ? 0.45 : 0 }} />
            <div
              className={`anat-glyph ${p.kind === "text" ? "is-text" : "is-code"}`}
              style={{ fontSize: size }}
            >
              {p.text}
            </div>
            <div className="anat-tick" style={{ opacity: below && p.label ? 0.45 : 0 }} />
            <div className="anat-lab anat-bottom">{below && p.label}</div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Mock browsers ---------- */

export function Browser({
  url = "my-site/index.html",
  children,
  className = "",
}: {
  url?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/** Outlines a part of a mock page and names it. */
export function Mark({
  on = true,
  label,
  side = "right",
  children,
  inline = false,
}: {
  on?: boolean;
  label?: string | undefined;
  side?: "right" | "left" | "below" | undefined;
  children: ReactNode;
  inline?: boolean | undefined;
}) {
  if (!on) return <>{children}</>;
  return (
    <div className={`mark ${inline ? "is-inline" : ""}`}>
      {children}
      {label && <span className={`mark-label mark-${side}`}>{label}</span>}
    </div>
  );
}

export type Marks = Partial<Record<string, string | true>>;

function M({
  id,
  marks,
  children,
  side,
  inline,
}: {
  id: string;
  marks: Marks;
  children: ReactNode;
  side?: "right" | "left" | "below";
  inline?: boolean;
}) {
  const v = marks[id];
  return (
    <Mark on={!!v} label={typeof v === "string" ? v : undefined} side={side} inline={inline}>
      {children}
    </Mark>
  );
}

/** Fictional course site used to explain headings and paragraphs. */
export function LearnPage({ part, marks = {} }: { part: "hero" | "section"; marks?: Marks }) {
  if (part === "hero") {
    return (
      <div className="mp">
        <div className="mp-nav">
          <b>pixelpath</b>
          <span>Courses</span>
          <span>Labs</span>
          <span>Pricing</span>
          <em>Join free</em>
        </div>
        <div className="mp-center">
          <M id="h1" marks={marks} side="right">
            <h1 className="mp-h1">Learn to build the web</h1>
          </M>
          <M id="p1" marks={marks} side="right">
            <p className="mp-p">Which skill do you want to start with?</p>
          </M>
          <div className="mp-tiles">
            {["Layout", "Text", "Images", "Forms", "Style", "Logic"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <em className="mp-btn">Start now</em>
        </div>
      </div>
    );
  }
  return (
    <div className="mp">
      <div className="mp-center">
        <M id="h2" marks={marks} side="right">
          <h2 className="mp-h2">Everything you need to practise</h2>
        </M>
        <div className="mp-split">
          <div className="mp-board">
            {[70, 90, 55, 80].map((w, i) => (
              <span key={i} style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="mp-copy">
            <M id="h3" marks={marks} side="right">
              <h3 className="mp-h3">Practice labs</h3>
            </M>
            <M id="p2" marks={marks} side="right">
              <p className="mp-p">
                Work through guided labs with real exercises. Every lab has a checklist, so you
                always know your next step. Pick one and start building.
              </p>
            </M>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Fictional journaling app used for the second set of examples. */
export function JournalPage({
  part,
  marks = {},
}: {
  part: "hero" | "section" | "cta" | "footer";
  marks?: Marks;
}) {
  if (part === "hero") {
    return (
      <div className="mp">
        <div className="mp-nav">
          <b>daftar</b>
          <M id="navlist" marks={marks} side="below" inline>
            <div className="mp-actions">
              <span>Log in</span>
              <em>Register</em>
            </div>
          </M>
        </div>
        <div className="mp-center">
          <M id="h1" marks={marks} side="right">
            <h1 className="mp-h1">
              Write your day, <span className="mp-hl">keep your calm</span>
            </h1>
          </M>
          <M id="p1" marks={marks} side="right">
            <p className="mp-p">
              A simple journal to capture, reflect on and plan your personal story.
            </p>
          </M>
          <M id="cta" marks={marks} side="below" inline>
            <div className="mp-actions">
              <em>Get started</em>
              <span>Learn more</span>
            </div>
          </M>
        </div>
      </div>
    );
  }
  if (part === "section") {
    return (
      <div className="mp">
        <div className="mp-center">
          <M id="h2" marks={marks} side="right">
            <h2 className="mp-h2">
              A journal you will <span className="mp-hl2">actually use</span>
            </h2>
          </M>
          <div className="mp-split">
            <div className="mp-copy">
              <M id="h3" marks={marks} side="below">
                <h3 className="mp-h3">Capture a thought in a few taps</h3>
              </M>
              <M id="p2" marks={marks} side="below">
                <p className="mp-p">
                  Open the app, type, done. No folders to manage and no setup to remember.
                </p>
              </M>
            </div>
            <div className="mp-phone">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (part === "cta") {
    return (
      <div className="mp">
        <div className="mp-center">
          <div className="mp-cta">
            <M id="h2" marks={marks} side="right">
              <h2 className="mp-h2 is-white">Start your first entry</h2>
            </M>
            <em className="mp-btn is-light">Get started</em>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="mp">
      <div className="mp-center mp-foot">
        <b>daftar</b>
        <M id="social" marks={marks} side="below" inline>
          <div className="mp-social">
            {[0, 1, 2, 3].map((i) => (
              <i key={i} />
            ))}
          </div>
        </M>
        <M id="links" marks={marks} side="below" inline>
          <div className="mp-links">
            <span>Home</span>
            <span>Log in</span>
            <span>Register</span>
          </div>
        </M>
        <M id="p3" marks={marks} side="below" inline>
          <small>Made with care in Cairo</small>
        </M>
      </div>
    </div>
  );
}

/** A tiny presentation-software window, used for the "HTML is like PowerPoint" analogies. */
export function DeckMock({ mode }: { mode: "empty" | "props" | "content" }) {
  return (
    <div className="deckmock">
      <div className="deckmock-top">
        <i />
        <i />
        <i />
        <span>Presentation1</span>
      </div>
      <div className="deckmock-main">
        <div className="deckmock-thumbs">
          <span className={mode !== "empty" ? "is-on" : ""} />
        </div>
        <div className="deckmock-slide">
          {mode === "content" ? (
            <div className="deckmock-content">
              <b>Top 5 Places to Study</b>
              <small>My list of the quiet corners where I get the most done</small>
              <ol>
                <li>The library</li>
                <li>A quiet lab</li>
                <li>Campus garden</li>
                <li>Home desk</li>
                <li>Coffee shop</li>
              </ol>
            </div>
          ) : (
            <>
              <b>Click to add title</b>
              <small>Click to add subtitle</small>
            </>
          )}
          {mode === "props" && (
            <div className="deckmock-props">
              <b>Presentation properties</b>
              {["Title", "Author", "Company", "Keywords"].map((k) => (
                <div key={k}>
                  <span>{k}</span>
                  <i />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
