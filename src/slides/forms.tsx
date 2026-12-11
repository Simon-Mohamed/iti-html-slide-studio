import type { ReactNode } from "react";

/** Card that holds a mock form. */
export function FormCard({
  title,
  children,
  className = "",
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`fm-card ${className}`}>
      {title && <div className="fm-title">{title}</div>}
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

export function Field({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="fm-field">
      {label && <div className="fm-label">{label}</div>}
      {children}
    </div>
  );
}

export function FmInput({
  value,
  placeholder,
  focus = false,
  off = false,
  bad = false,
  width,
}: {
  value?: string;
  placeholder?: string;
  focus?: boolean;
  off?: boolean;
  bad?: boolean;
  width?: number;
}) {
  const cls = `fm-input${!value && placeholder ? " is-ph" : ""}${focus ? " is-focus" : ""}${off ? " is-off" : ""}${bad ? " is-bad" : ""}`;
  return (
    <div className={cls} style={width ? { width } : undefined}>
      {value || placeholder || " "}
    </div>
  );
}

export function FmTextarea({ value, height = 150 }: { value?: string; height?: number }) {
  return (
    <div className="fm-input is-area" style={{ height }}>
      {value}
    </div>
  );
}

export function FmSelect({
  value,
  open = false,
  options = [],
  on,
}: {
  value?: string;
  open?: boolean;
  options?: string[];
  on?: string;
}) {
  return (
    <div>
      <div className={`fm-input fm-select ${open ? "is-focus" : ""}`}>{value || " "}</div>
      {open && (
        <div className="fm-menu">
          {options.map((o) => (
            <div key={o} className={o === on ? "is-on" : ""}>
              {o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function FmButton({ children, link = false }: { children: ReactNode; link?: boolean }) {
  return <span className={`fm-btn ${link ? "is-link" : ""}`}>{children}</span>;
}

export function FmCheck({ label, on = false }: { label: string; on?: boolean }) {
  return (
    <div className="fm-opt">
      <span className={`fm-box ${on ? "is-on" : ""}`} />
      {label}
    </div>
  );
}

export function FmRadio({ label, on = false }: { label: string; on?: boolean }) {
  return (
    <div className="fm-opt">
      <span className={`fm-dot ${on ? "is-on" : ""}`} />
      {label}
    </div>
  );
}

/** name="value" chip showing what the server receives. */
export function Pair({ name, value }: { name: string; value: string }) {
  return (
    <span className="pair">
      {name}
      <i>=&quot;{value}&quot;</i>
    </span>
  );
}

/** Ink panel that shows an HTTP request line + data. */
export function Request({
  head = "Request",
  lines,
  size = 30,
}: {
  head?: string;
  lines: ReactNode[];
  size?: number;
}) {
  return (
    <div className="req">
      <div className="req-head">{`> ${head}`}</div>
      <div className="req-body" style={{ fontSize: size }}>
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </div>
  );
}

export function UrlBar({ children }: { children: ReactNode }) {
  return <div className="urlbar">{children}</div>;
}

/** A coarse pixel grid showing a blocky diagonal curve (raster). */
export function PixelCurve({ n = 12 }: { n?: number }) {
  const cells = Array.from({ length: n * n }, (_, i) => {
    const x = i % n;
    const y = Math.floor(i / n);
    const cx = (x + 0.5) / n;
    const cy = (y + 0.5) / n;
    // a circle ring
    const d = Math.hypot(cx - 0.5, cy - 0.5);
    return d > 0.22 && d < 0.4;
  });
  return (
    <div className="px" style={{ ["--n" as string]: n }}>
      {cells.map((on, i) => (
        <i
          key={i}
          style={{
            background: on ? "var(--primary)" : "oklch(0.95 0.004 30)",
            outline: "1px solid #fff",
          }}
        />
      ))}
    </div>
  );
}

export function VectorCurve() {
  return (
    <svg viewBox="0 0 100 100" className="w-full" role="img" aria-label="A smooth vector ring">
      <circle cx="50" cy="50" r="31" fill="none" stroke="var(--primary)" strokeWidth="18" />
    </svg>
  );
}
