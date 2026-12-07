import type { ReactNode } from "react";
import itiLogo from "@/assets/iti-logo.asset.json";
import itiPattern from "@/assets/iti-pattern.asset.json";

export type Tone = "light" | "red" | "ink";

/** 1920 × 1080 slide canvas. Every slide in the deck is wrapped in this. */
export function Slide({
  tone = "light",
  module,
  n,
  children,
}: {
  tone?: Tone;
  module?: string;
  n: number;
  children: ReactNode;
}) {
  return (
    <div className={`d-slide d-${tone}`}>
      {tone === "light" && module && <div className="d-module">{module}</div>}
      <div className="d-body">{children}</div>
      {tone === "red" && (
        <div className="d-pattern" style={{ backgroundImage: `url(${itiPattern.url})` }} aria-hidden="true" />
      )}
      <footer className="d-foot">
        <img className="d-logo" src={itiLogo.url} alt="" />
        <span>HTML Course · ITI Menoufia</span>
        <span className="d-n">{String(n).padStart(2, "0")}</span>
      </footer>
    </div>
  );
}

export function Title({ kicker, children, lead }: { kicker?: string; children: ReactNode; lead?: ReactNode }) {
  return (
    <div className="d-head">
      {kicker && <div className="d-kicker">{kicker}</div>}
      <h2 className="d-title">{children}</h2>
      {lead && <p className="d-lead">{lead}</p>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`d-card ${className}`}>{children}</div>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="d-tag">{children}</span>;
}

export function Pin({ n }: { n: number | string }) {
  return <span className="d-pin">{n}</span>;
}

/** Numbered explanations that sit beside a code sample. */
export function Notes({ items }: { items: { n: number | string; title?: string; text: ReactNode }[] }) {
  return (
    <div className="d-notes">
      {items.map((it) => (
        <div key={String(it.n) + String(it.title)} className="d-note">
          <Pin n={it.n} />
          <div>
            {it.title && <div className="d-note-title">{it.title}</div>}
            <div className="d-note-text">{it.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Caption that explains a diagram or example. */
export function Callout({ children }: { children: ReactNode }) {
  return <p className="d-callout">{children}</p>;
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
  className?: string;
}) {
  return (
    <div className={`d-code ${className}`} style={{ fontSize: size }}>
      {lines.map((raw, i) => {
        const lead = raw.length - raw.trimStart().length;
        const body = raw.trimStart();
        return (
          <div key={i} className={`d-cl${dim.includes(i) ? " d-dim" : ""}${hl.includes(i) ? " d-hl" : ""}`}>
            <span className="d-cl-text">
              {guides
                ? Array.from({ length: Math.floor(lead / 2) }, (_, k) => <span key={k} className="d-guide" />)
                : " ".repeat(lead)}
              {colorize(body, `l${i}`)}
            </span>
            {tags[i] && <span className="d-cl-tag">{tags[i]}</span>}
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
    <div className="d-anat">
      {parts.map((p, i) => (
        <div key={i} className="d-anat-col">
          <div className="d-anat-lab d-anat-top">{p.at !== "below" && p.label}</div>
          <div className={`d-anat-glyph ${p.kind === "text" ? "is-text" : ""}`} style={{ fontSize: size }}>
            {p.text}
          </div>
          <div className="d-anat-lab d-anat-bottom">{p.at === "below" && p.label}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Mock browsers ---------- */

export function Browser({ url = "my-site/index.html", children, className = "" }: { url?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`d-browser ${className}`}>
      <div className="d-browser-bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <div className="d-browser-page">{children}</div>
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
    <div className={`d-mark ${inline ? "is-inline" : ""}`}>
      {children}
      {label && <span className={`d-mark-label d-mark-${side}`}>{label}</span>}
    </div>
  );
}

export type Marks = Partial<Record<string, string | true>>;

function M({ id, marks, children, side, inline }: { id: string; marks: Marks; children: ReactNode; side?: "right" | "left" | "below"; inline?: boolean }) {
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
      <div className="mp mp-learn">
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
    <div className="mp mp-learn">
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
                Work through guided labs with real exercises. Every lab has a checklist, so you always know your next
                step. Pick one and start building.
              </p>
            </M>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Fictional journaling app used for the second set of examples. */
export function JournalPage({ part, marks = {} }: { part: "hero" | "section" | "cta" | "footer"; marks?: Marks }) {
  if (part === "hero") {
    return (
      <div className="mp mp-journal">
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
            <p className="mp-p">A simple journal to capture, reflect on and plan your personal story.</p>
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
      <div className="mp mp-journal">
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
                <p className="mp-p">Open the app, type, done. No folders to manage and no setup to remember.</p>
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
      <div className="mp mp-journal">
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
    <div className="mp mp-journal">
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
    <div className="d-deckmock">
      <div className="d-deckmock-top">
        <i />
        <i />
        <i />
        <span>Presentation1</span>
      </div>
      <div className="d-deckmock-main">
        <div className="d-deckmock-thumbs">
          <span className={mode !== "empty" ? "is-on" : ""} />
        </div>
        <div className="d-deckmock-slide">
          {mode === "content" ? (
            <div className="d-deckmock-content">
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
            <div className="d-deckmock-props">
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

/** Simple folder / file tree. */
export type TreeNode = { name: string; kind: "disk" | "folder" | "file"; depth: number; mark?: string };
