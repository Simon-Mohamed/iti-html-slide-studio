import type { ReactNode } from "react";
import { FileCode, Folder, HardDrive } from "lucide-react";
import { Slide } from "./parts";

/* ---------- Section dividers ---------- */

/** Module opener — red, impact. Giant mono numeral, display title, optional topic chips. */
export function ModuleOpener({
  n,
  num,
  kicker,
  title,
  items,
}: {
  n: number;
  num: string;
  kicker: string;
  title: ReactNode;
  items?: string[] | undefined;
}) {
  return (
    <Slide tone="red" n={n} module={kicker}>
      <div className="rise flex h-full flex-col justify-center">
        <div className="slide-mono text-[230px] font-bold leading-none">{num}</div>
        <h2 className="slide-title-lg mt-6 max-w-[1500px] !text-[128px]">{title}</h2>
        <div className="mt-10 flex min-h-[70px] flex-wrap gap-4">
          {items?.map((t, i) => (
            <span
              key={t}
              className="fade-in slide-body rounded-full bg-white px-9 py-3 font-bold text-primary-deep shadow-[0_18px_30px_-16px_rgba(0,0,0,.5)]"
              style={{ animationDelay: `${i * 0.09}s` }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Slide>
  );
}

/** Sub-section divider — ink, with a "what we'll cover" column. */
export function TopicDivider({
  n,
  kicker,
  title,
  items,
  icon,
}: {
  n: number;
  kicker: string;
  title: ReactNode;
  items: string[];
  icon: ReactNode;
}) {
  return (
    <Slide tone="ink" n={n} module={kicker}>
      <div className="pointer-events-none absolute -right-[60px] -top-[10px] text-primary opacity-[0.1] [&>svg]:h-[760px] [&>svg]:w-[760px] [&>svg]:stroke-[0.6]">
        {icon}
      </div>
      <div className="rise relative grid h-full grid-cols-[1fr_560px] items-center gap-[90px]">
        <div>
          <div className="grid h-[104px] w-[104px] place-items-center rounded-[52px_16px_52px_16px] bg-primary text-white shadow-[0_20px_40px_-16px_var(--primary)] [&>svg]:h-[52px] [&>svg]:w-[52px]">
            {icon}
          </div>
          <h2 className="slide-title-lg mt-10 !text-[132px]">{title}</h2>
          <div className="title-bar !w-[160px]" />
        </div>
        <div className="border-l-2 border-white/15 pl-12">
          <div className="slide-kicker mb-8 text-primary-soft/70">In this section</div>
          <div className="flex flex-col gap-3">
            {items.map((t, i) => (
              <div key={t} className="flex items-baseline gap-6 border-b border-white/12 py-5">
                <span
                  className="slide-mono text-[26px] font-bold text-primary"
                  style={{ color: "color-mix(in oklab, var(--primary) 70%, white)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="slide-display text-[40px] font-bold leading-[1.15]">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}

/* ---------- Tag grid ---------- */

const ALL_TAGS = [
  "a",
  "abbr",
  "address",
  "article",
  "aside",
  "audio",
  "b",
  "blockquote",
  "body",
  "button",
  "caption",
  "cite",
  "details",
  "div",
  "em",
  "figcaption",
  "footer",
  "head",
  "hr",
  "iframe",
  "img",
  "input",
  "label",
  "li",
  "map",
  "nav",
  "ol",
  "p",
  "script",
  "select",
  "span",
  "strong",
  "style",
  "sub",
  "sup",
  "svg",
  "table",
  "tbody",
  "td",
  "textarea",
];
const COMMON_TAGS = new Set([
  "a",
  "body",
  "button",
  "div",
  "footer",
  "head",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "script",
  "select",
  "span",
  "textarea",
]);

export function TagGrid() {
  return (
    <div className="grid grid-cols-8 gap-x-3.5 gap-y-3.5">
      {ALL_TAGS.map((t) => (
        <span
          key={t}
          className={`rounded-[22px_8px_22px_8px] px-3 py-3 text-center font-mono text-[26px] font-bold ${
            COMMON_TAGS.has(t)
              ? "bg-[image:var(--gradient-red)] text-white shadow-[0_14px_26px_-14px_var(--primary)]"
              : "border border-border bg-white text-muted-foreground/70"
          }`}
        >
          {`<${t}>`}
        </span>
      ))}
    </div>
  );
}

/* ---------- Folder tree ---------- */

export type TreeRow = {
  name: string;
  kind: "disk" | "folder" | "file";
  depth: number;
  mark?: boolean;
};

export function Tree({ rows, dense = false }: { rows: TreeRow[]; dense?: boolean }) {
  const step = dense ? 44 : 54;
  const icon = dense ? "h-[34px] w-[34px]" : "h-[40px] w-[40px]";
  return (
    <div className={`flex flex-col ${dense ? "gap-1.5" : "gap-3"}`}>
      {rows.map((r) => (
        <div
          key={r.name + r.depth}
          className={`tree-row${r.mark ? " is-mark" : ""}`}
          style={{
            marginLeft: r.depth * step,
            padding: r.mark ? "4px 18px" : "4px 0",
            width: "fit-content",
            fontSize: dense ? 28 : undefined,
          }}
        >
          {r.depth > 0 && <span className="text-primary/40">└</span>}
          {r.kind === "disk" && <HardDrive className={`${icon} text-primary`} />}
          {r.kind === "folder" && <Folder className={`${icon} fill-primary/15 text-primary`} />}
          {r.kind === "file" && <FileCode className={`${icon} text-muted-foreground`} />}
          <span>{r.name}</span>
        </div>
      ))}
    </div>
  );
}

/** Ink breadcrumb strip for file paths — same panel language as code. */
export function PathBar({ children }: { children: string }) {
  const size = children.length > 55 ? 24 : 28;
  return (
    <div
      className="slide-prompt slide-mono flex items-center gap-5 !rounded-[40px_16px_16px_16px] px-10 py-5 font-semibold"
      style={{ fontSize: size }}
    >
      <span
        className="text-primary"
        style={{ color: "color-mix(in oklab, var(--primary) 75%, white)" }}
      >
        {">"}
      </span>
      <span>{children}</span>
    </div>
  );
}

/* ---------- File sheet (document with a folded corner) ---------- */

export function FileSheet({ on = false, children }: { on?: boolean; children: ReactNode }) {
  const fold = 72;
  return (
    <div
      className="relative"
      style={{
        filter: "drop-shadow(0 30px 28px color-mix(in oklab, var(--primary) 22%, transparent))",
      }}
    >
      <div
        className={`flex h-full flex-col items-center gap-5 px-8 pb-10 pt-14 text-center ${on ? "bg-[image:var(--gradient-red)] text-white" : "bg-white text-foreground"}`}
        style={{
          clipPath: `polygon(0 0, calc(100% - ${fold}px) 0, 100% ${fold}px, 100% 100%, 0 100%)`,
          borderRadius: "0 0 28px 28px",
        }}
      >
        {children}
      </div>
      <span
        className="absolute right-0 top-0"
        style={{
          width: fold,
          height: fold,
          background: on
            ? "color-mix(in oklab, var(--primary-deep) 80%, black)"
            : "var(--primary-soft)",
          clipPath: "polygon(0 0, 100% 100%, 0 100%)",
          borderBottomLeftRadius: 14,
        }}
      />
    </div>
  );
}

/** Arrow with a label above it, used in left → right flows. */
export function FlowArrow({ label, light = false }: { label?: string; light?: boolean }) {
  return (
    <div className="flex flex-1 flex-col items-center px-4">
      {label && (
        <span
          className={`slide-mono mb-3 text-[32px] font-bold ${light ? "text-white" : "text-primary"}`}
        >
          {label}
        </span>
      )}
      <div className={`relative h-[6px] w-full rounded ${light ? "bg-white" : "bg-primary"}`}>
        <span
          className={`absolute -right-1 -top-[11px] h-0 w-0 border-y-[14px] border-l-[22px] border-y-transparent ${light ? "border-l-white" : "border-l-primary"}`}
        />
      </div>
    </div>
  );
}
