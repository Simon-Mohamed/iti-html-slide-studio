import { Boxes, Check, Layers, X } from "lucide-react";
import { Anatomy, Browser, Callout, Code, Slide, Split, Title } from "./parts";
import { ModuleOpener, TopicDivider } from "./visuals";
import { Pair } from "./forms";
import { C, QuillPage, Rg, Skeleton, Wire, type QMarks } from "./semantic";
import type { SlideDef } from "./slides";

const M5 = "05 · HTML forms";
const M6 = "06 · Containers & semantic HTML";

/* ------------------------------ small visuals ------------------------------ */

const HUES = [25, 305, 275, 55, 150, 245];

function Crate({ label, hue, dim = false }: { label: string; hue: number; dim?: boolean }) {
  const fill = `oklch(0.86 0.09 ${hue})`;
  const edge = `oklch(0.58 0.17 ${hue})`;
  const ink = `oklch(0.4 0.14 ${hue})`;
  return (
    <div
      className="flex flex-col items-center transition-opacity duration-500"
      style={{ opacity: dim ? 0.25 : 1 }}
    >
      <div
        className="h-[36px] w-[290px] rounded-xl"
        style={{ background: `oklch(0.93 0.05 ${hue})`, boxShadow: `inset 0 0 0 5px ${edge}` }}
      />
      <div
        className="-mt-1 flex h-[150px] w-[260px] items-center justify-center px-8 text-center font-display text-[34px] font-bold leading-tight"
        style={{
          background: fill,
          color: ink,
          clipPath: "polygon(0 0,100% 0,93% 100%,7% 100%)",
          boxShadow: `inset 0 -8px 0 ${edge}`,
        }}
      >
        {label}
      </div>
    </div>
  );
}

const PILE: [string, number, number, number][] = [
  ["chairs", 6, 14, -9],
  ["toys", 30, 6, 7],
  ["tools", 58, 16, -5],
  ["books", 78, 4, 10],
  ["work files", 12, 42, 6],
  ["bags", 40, 36, -12],
  ["bike parts", 64, 44, 5],
  ["paint", 3, 70, -4],
  ["lamp", 28, 66, 11],
  ["clothes", 52, 72, -7],
  ["cables", 76, 68, 8],
];

function Pile() {
  return (
    <div className="relative h-[560px] w-[1000px] overflow-hidden rounded-[60px_20px_20px_20px] border-[6px] border-ink bg-secondary">
      {PILE.map(([t, x, y, r]) => (
        <span
          key={t}
          className="slide-mono absolute rounded-xl border-2 border-ink/50 bg-white px-6 py-3 text-[32px] font-bold shadow-md"
          style={{ left: `${x}%`, top: `${y}%`, transform: `rotate(${r}deg)` }}
        >
          {t}
        </span>
      ))}
      <span className="slide-kicker absolute bottom-4 left-6 text-primary">
        Everything in one pile
      </span>
    </div>
  );
}

function Tick({ ok }: { ok: boolean }) {
  return ok ? (
    <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[oklch(0.62_0.16_150)] text-white">
      <Check className="h-[40px] w-[40px]" strokeWidth={4} />
    </span>
  ) : (
    <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-primary text-white">
      <X className="h-[40px] w-[40px]" strokeWidth={4} />
    </span>
  );
}

function QuillView({ m, off }: { m: QMarks; off: number }) {
  const k = 0.48;
  return (
    <Browser url="quill.app">
      <div style={{ width: 1500 * k, height: 580, overflow: "hidden", position: "relative" }}>
        <div
          style={{
            width: 1500,
            transform: `translateY(${-off * k}px) scale(${k})`,
            transformOrigin: "top left",
            transition: "transform .8s ease",
          }}
        >
          <QuillPage m={m} />
        </div>
      </div>
    </Browser>
  );
}

const OFFS = [0, 760, 1900];

function OrbitSite({ s }: { s: number }) {
  const sec = s === 0;
  const small = s === 1;
  const chips = ["Figma", "Pixar", "Nike", "Amazon", "Uber", "Toyota", "Snow", "Plaid"];
  return (
    <div className="mp !p-8" style={{ width: 1180 }}>
      <div className="mp-nav !mb-4 !text-[22px]">
        <b>orbit</b>
        <span>Product</span>
        <span>Solutions</span>
        <span>Pricing</span>
        <em>Get started</em>
      </div>
      <Rg
        tag="section container"
        c={C.struct}
        on={sec || small}
        w={5}
        fs={26}
        className="px-8 pb-8 pt-14"
      >
        <div className="mp-center !gap-5">
          <h2 className="mp-h2 !text-[44px]">Millions run on Orbit every day</h2>
          <Rg
            tag="smaller content container"
            c={C.section}
            on={small}
            w={5}
            fs={22}
            className="w-full px-8 pb-6 pt-12"
          >
            <div className="grid grid-cols-4 gap-3">
              {chips.map((c) => (
                <span
                  key={c}
                  className="rounded-lg bg-secondary py-3 text-[24px] font-bold text-muted-foreground"
                >
                  {c}
                </span>
              ))}
            </div>
          </Rg>
        </div>
      </Rg>
      <Rg
        tag="section container"
        c={C.struct}
        on={sec || small}
        w={5}
        fs={26}
        className="mt-5 px-8 pb-8 pt-14"
      >
        <div className="mp-center !gap-5">
          <h2 className="mp-h2 !text-[44px]">Finally, all your work in one place</h2>
          <div className="grid w-full grid-cols-3 gap-4">
            {["Wikis", "Projects", "Docs"].map((c) => (
              <Rg
                key={c}
                tag=""
                c={C.section}
                on={small}
                w={5}
                className="rounded-lg bg-secondary px-6 py-8 text-left"
              >
                <div className="mp-h3 !text-[30px]">{c}</div>
                <div className="mt-2 h-3 w-4/5 rounded-full bg-muted-foreground/25" />
                <div className="mt-2 h-3 w-3/5 rounded-full bg-muted-foreground/25" />
              </Rg>
            ))}
          </div>
        </div>
      </Rg>
    </div>
  );
}

/* --------------------------------- slides --------------------------------- */

export const PART3_CONTAINERS: SlideDef[] = [
  /* value attribute reminder */
  {
    title: "Value attribute reminder",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Title kicker="Forms recap" size="md">
          Value attribute reminder
        </Title>
        <div className="mt-8 grid grid-cols-2 gap-10">
          <div className="slide-card rise flex flex-col items-center gap-10 px-10 py-12">
            <div className="slide-kicker text-primary">Text input</div>
            <Anatomy
              size={42}
              parts={[
                { text: "title", label: "Name" },
                { text: "=", label: "", at: "below" },
                { text: '"car wash business"', label: "User-entered value" },
              ]}
            />
            <div className="text-center text-[28px] leading-snug">The user decides the value.</div>
          </div>
          <div
            className="slide-card flex flex-col items-center gap-10 px-10 py-12 transition-opacity duration-500"
            style={{ opacity: s >= 1 ? 1 : 0.12 }}
          >
            <div className="slide-kicker text-primary">Radio input</div>
            <Anatomy
              size={42}
              parts={[
                { text: "size", label: "Name" },
                { text: "=", label: "", at: "below" },
                { text: '"s"', label: "Predefined value" },
              ]}
            />
            <div className="text-center text-[28px] leading-snug">
              The developer decides the value.
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* checkbox vs radio */
  {
    title: "Checkbox vs radio buttons",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Title kicker="Choosing the right control" size="md">
          Checkbox vs. radio buttons
        </Title>
        <div className="mt-6 grid grid-cols-2 gap-8">
          <div className="slide-card flex flex-col gap-5 px-8 py-8">
            <div className="slide-display text-[46px] font-extrabold text-primary">Checkbox</div>
            <div className="text-[26px] leading-snug">
              One or more options can be submitted, so each option has a unique name.
            </div>
            <Code
              size={18}
              hl={s >= 1 ? [0, 1, 2] : []}
              lines={[
                '<input id="topping-1" type="checkbox" name="pineapple" />',
                '<input id="topping-2" type="checkbox" name="corn" />',
                '<input id="topping-3" type="checkbox" name="olives" />',
              ]}
            />
            <div className="flex flex-wrap gap-3">
              <Pair name="pineapple" value="on" />
              <Pair name="olives" value="on" />
            </div>
            <div
              className="transition-opacity duration-500 text-[28px] font-bold text-primary"
              style={{ opacity: s >= 1 ? 1 : 0 }}
            >
              value is not needed — every input has a unique name.
            </div>
          </div>
          <div className="slide-card flex flex-col gap-5 px-8 py-8">
            <div className="slide-display text-[46px] font-extrabold text-primary">
              Radio buttons
            </div>
            <div className="text-[26px] leading-snug">
              Only one option can be submitted, so every option has the same name.
            </div>
            <Code
              size={18}
              hl={s >= 1 ? [0, 1, 2] : []}
              lines={[
                '<input id="small" type="radio" name="size" value="s" />',
                '<input id="medium" type="radio" name="size" value="m" />',
                '<input id="large" type="radio" name="size" value="l" />',
              ]}
            />
            <div className="flex flex-wrap gap-3">
              <Pair name="size" value="m" />
            </div>
            <div
              className="transition-opacity duration-500 text-[28px] font-bold text-primary"
              style={{ opacity: s >= 1 ? 1 : 0 }}
            >
              value is needed — every input has the same name.
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  /* ------------------------------ module 06 ------------------------------ */
  {
    title: "Containers & semantic HTML",
    steps: 1,
    render: (_s, n) => (
      <ModuleOpener
        n={n}
        num="06"
        kicker="Module 06"
        title="Containers & semantic HTML"
        items={["Block and inline", "Div and span", "Semantic HTML", "Semantic vs div"]}
      />
    ),
  },
  {
    title: "Block and inline",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="Containers & semantic HTML"
        title="Block and inline"
        items={["Block & inline elements", "Nesting block & inline elements"]}
        icon={<Layers />}
      />
    ),
  },
  /* what are block and inline */
  {
    title: "What are block and inline elements?",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M6}>
        <Title
          kicker="Default behaviour"
          size="md"
          lead="Every HTML element is, by default, either a block or an inline element."
        >
          Block and inline elements
        </Title>
        <div className="mt-6 grid grid-cols-2 gap-10">
          <div
            className="slide-card flex flex-col gap-5 px-10 py-9 transition-opacity duration-500"
            style={{ opacity: s === 1 ? 0.2 : 1 }}
          >
            <div className="slide-display text-[48px] font-extrabold text-primary">
              Block elements
            </div>
            <div className="flex flex-col gap-3">
              {["<h1>", "<p>", "<ul>"].map((t) => (
                <div
                  key={t}
                  className="slide-mono rounded-lg bg-[image:var(--gradient-red)] px-6 py-4 text-[30px] font-bold text-white"
                >
                  {t}
                </div>
              ))}
            </div>
            <ul className="text-[28px] leading-snug">
              <li>Starts on a new line</li>
              <li>Takes up the full width of the page</li>
            </ul>
            <div
              className="slide-mono text-[26px] font-bold text-primary transition-opacity duration-500"
              style={{ opacity: s === 2 ? 1 : 0 }}
            >
              {"<h1> <p> <ul> <li>"}
            </div>
          </div>
          <div
            className="slide-card flex flex-col gap-5 px-10 py-9 transition-opacity duration-500"
            style={{ opacity: s === 0 ? 0.2 : 1 }}
          >
            <div className="slide-display text-[48px] font-extrabold text-primary">
              Inline elements
            </div>
            <div className="flex flex-col gap-3">
              <div className="slide-mono rounded-lg bg-muted px-6 py-2 text-[24px] font-bold text-muted-foreground">
                {"<p>  — a block"}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {["<a>", "<img>", "<br>", "<input>"].map((t) => (
                  <span
                    key={t}
                    className="slide-mono rounded-lg bg-ink px-5 py-4 text-[30px] font-bold text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <ul className="text-[28px] leading-snug">
              <li>Does not start on a new line, unless it comes after a block element</li>
              <li>Only as wide as its content</li>
            </ul>
            <div
              className="slide-mono text-[26px] font-bold text-primary transition-opacity duration-500"
              style={{ opacity: s === 2 ? 1 : 0 }}
            >
              {"<a> <img> <br> <input>"}
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* nesting: inline inside block */
  {
    title: "Nesting inline inside block",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M6}>
        <Title
          kicker="Nesting"
          size="md"
          lead="An inline element can be nested inside a block element."
        >
          Nesting inline and block elements
        </Title>
        <div className="rise mt-8 grid grid-cols-[1fr_820px] items-center gap-12">
          <Code
            size={32}
            guides
            lines={[
              "<ul>",
              '  <li><a href="login">Login</a></li>',
              '  <li><a href="register">Register</a></li>',
              "</ul>",
            ]}
          />
          <div className="flex flex-col gap-4">
            {["login", "register"].map((h) => (
              <Rg key={h} tag="<li> block" c={C.section} w={5} fs={24} className="px-8 pb-6 pt-12">
                <Rg
                  tag="<a> inline"
                  c={C.struct}
                  w={5}
                  fs={22}
                  className="mt-1 inline-block px-6 pb-3 pt-12 text-[30px] font-semibold"
                >
                  {h === "login" ? "Login" : "Register"}
                </Rg>
              </Rg>
            ))}
          </div>
        </div>
      </Slide>
    ),
  },
  /* invalid vs valid */
  {
    title: "Block inside inline",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M6}>
        <Title
          kicker="Nesting"
          size="md"
          lead="Placing a block element inside an inline element is invalid."
        >
          Nesting inline and block elements
        </Title>
        <div className="mt-5 grid grid-cols-2 gap-10">
          <div className="slide-card flex flex-col items-center gap-5 px-10 py-6">
            <div className="flex items-center gap-4">
              <Tick ok={false} />
              <span className="slide-display text-[48px] font-extrabold">Invalid</span>
            </div>
            <Code size={30} lines={['<a href="login"><h1>Login</h1></a>']} />
            <Rg tag="<a> inline" c={C.struct} w={5} fs={22} className="w-full px-8 pb-8 pt-12">
              <Rg
                tag="<h1> block"
                c={C.section}
                w={5}
                fs={22}
                className="px-8 pb-5 pt-10 text-[40px] font-bold"
              >
                Login
              </Rg>
            </Rg>
          </div>
          <div
            className="slide-card flex flex-col items-center gap-5 px-10 py-6 transition-opacity duration-500"
            style={{ opacity: s >= 1 ? 1 : 0.1 }}
          >
            <div className="flex items-center gap-4">
              <Tick ok />
              <span className="slide-display text-[48px] font-extrabold">Valid</span>
            </div>
            <Code size={30} lines={['<h1><a href="login">Login</a></h1>']} />
            <Rg tag="<h1> block" c={C.section} w={5} fs={22} className="w-full px-8 pb-8 pt-12">
              <Rg
                tag="<a> inline"
                c={C.struct}
                w={5}
                fs={22}
                className="inline-block px-8 pb-4 pt-10 text-[40px] font-bold"
              >
                Login
              </Rg>
            </Rg>
          </div>
        </div>
        <Callout className="mt-8 !text-[30px]">
          Put the inline element inside the block, never the other way round.
        </Callout>
      </Slide>
    ),
  },
  /* matrix */
  {
    title: "Nesting rules at a glance",
    steps: 2,
    render: (s, n) => {
      const cell = (ok: boolean, code: string, on: boolean) => (
        <div
          className="slide-card flex flex-col items-center justify-center gap-4 px-6 py-6 transition-opacity duration-500"
          style={{ opacity: on ? 1 : 0.08 }}
        >
          <Tick ok={ok} />
          <span className="slide-mono text-[28px] font-semibold">{code}</span>
        </div>
      );
      const head = (t: string) => (
        <div className="slide-display flex items-center justify-center text-[46px] font-extrabold text-primary">
          {t}
        </div>
      );
      return (
        <Slide n={n} module={M6}>
          <Title kicker="Parent × child" size="md">
            Nesting inline and block elements
          </Title>
          <div
            className="mt-6 grid grid-cols-[210px_1fr_1fr] grid-rows-[70px_1fr_1fr] gap-4"
            style={{ height: 560 }}
          >
            <div className="slide-kicker flex items-end pb-2 text-muted-foreground">
              Parent ↓ · Child →
            </div>
            {head("Block")}
            {head("Inline")}
            {head("Block")}
            {cell(true, "<ul><li></li></ul>", true)}
            {cell(true, "<h1><a></a></h1>", true)}
            {head("Inline")}
            {cell(false, "<a><h1></h1></a>", s >= 1)}
            {cell(true, "<a><img></a>", s >= 1)}
          </div>
        </Slide>
      );
    },
  },
  {
    title: "Div and span",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="Containers & semantic HTML"
        title="Div and span"
        items={["Containers", "The div element", "The span element", "Div vs. span"]}
        icon={<Boxes />}
      />
    ),
  },
  /* container analogy */
  {
    title: "Containers",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M6}>
        <Title
          kicker="An analogy"
          size="md"
          lead={
            [
              "A shed with everything piled in together.",
              "Boxes help — but labels matter.",
              "Meaningful labels make content easy to find.",
            ][s] ?? ""
          }
        >
          Containers
        </Title>
        <div className="fade-in mt-6 flex justify-center" key={s}>
          {s === 0 ? (
            <Pile />
          ) : (
            <div className="grid grid-cols-3 gap-x-14 gap-y-8">
              {(s === 1
                ? ["Box 1", "Box 2", "Box 3", "Box 4", "Box 5", "Box 6"]
                : ["0-6 months", "Toys", "Work stuff", "6-12 months", "12-24 months", "Books"]
              ).map((l, i) => (
                <Crate key={l} label={l} hue={HUES[i]!} />
              ))}
            </div>
          )}
        </div>
        {s >= 1 && (
          <div className="slide-kicker mt-6 text-center text-primary">
            {s === 1 ? "Not very helpful" : "A lot more helpful"}
          </div>
        )}
      </Slide>
    ),
  },
  /* container definition */
  {
    title: "Containers in a web page",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M6}>
        <Split
          asideWidth={560}
          gap={50}
          aside={
            <div>
              <Title
                kicker="Definition"
                size="md"
                lead="A container groups content. Used with CSS, it controls the positioning and styling of content blocks."
              >
                Containers
              </Title>
              <div className="mt-8">
                <Callout className="!text-[30px]">
                  {s === 0
                    ? "Large containers divide the page into sections."
                    : "Smaller containers group the content inside each section."}
                </Callout>
              </div>
            </div>
          }
        >
          <Browser url="orbit.app">
            <div style={{ width: 1180 * 0.8, height: 700, overflow: "hidden" }}>
              <div style={{ transform: "scale(.8)", transformOrigin: "top left", width: 1180 }}>
                <OrbitSite s={s} />
              </div>
            </div>
          </Browser>
        </Split>
      </Slide>
    ),
  },
  /* div element */
  {
    title: "The div element",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M6}>
        <Title
          kicker="Block-level container"
          size="md"
          lead="A block-level container element used to group content for styling and positioning."
        >
          The div element
        </Title>
        <div className="rise mt-10 grid grid-cols-[1fr_760px] items-center gap-14">
          <Code
            size={40}
            tags={{ 0: "Opening tag", 2: "Closing tag" }}
            lines={["<div>", "  <!-- code block -->", "</div>"]}
          />
          <Rg
            tag="<div> — block"
            c={C.div}
            w={6}
            fs={26}
            className="flex flex-col gap-4 px-8 pb-8 pt-14"
          >
            {["Heading", "Paragraph", "Button"].map((t) => (
              <div
                key={t}
                className="rounded-xl border-2 border-border bg-white px-6 py-4 text-[28px] font-semibold"
              >
                {t}
              </div>
            ))}
          </Rg>
        </div>
      </Slide>
    ),
  },
  /* inline containers */
  {
    title: "Inline containers",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M6}>
        <Title
          kicker="Inline-level container"
          size="md"
          lead="An inline container element, most commonly used to style a portion of text."
        >
          Inline containers
        </Title>
        <div className="rise mt-6">
          <Browser url="designly.app">
            <div className="mp !py-10 w-full">
              <div className="mp-center !gap-10">
                <h2 className="mp-h2 !text-[56px]">
                  What will you{" "}
                  <Rg
                    tag="inline container"
                    c={C.struct}
                    w={5}
                    fs={20}
                    inline
                    className="inline-block px-4 pt-0 text-primary underline decoration-transparent"
                    style={{ paddingTop: 26 }}
                  >
                    design
                  </Rg>{" "}
                  today?
                </h2>
                <Rg
                  tag="block container"
                  c={C.section}
                  w={5}
                  fs={22}
                  className="w-full px-8 pb-8 pt-12"
                >
                  <div className="grid grid-cols-5 gap-5">
                    {["Docs", "Boards", "Slides", "Social", "Videos"].map((t, i) => (
                      <div
                        key={t}
                        className="rounded-xl px-4 py-12 text-[28px] font-bold text-white"
                        style={{ background: `oklch(0.62 0.16 ${HUES[i]})` }}
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                </Rg>
              </div>
            </div>
          </Browser>
        </div>
      </Slide>
    ),
  },
  /* span element */
  {
    title: "The span element",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M6}>
        <Title kicker="Inline container" size="md">
          The span element
        </Title>
        <div className="mt-14 flex flex-col items-center gap-12">
          {s === 0 ? (
            <div className="fade-in w-full">
              <Anatomy
                size={58}
                parts={[
                  { text: "<h1>Create ", label: "" },
                  { text: "<span>", label: "Opening tag" },
                  { text: " Amazing ", label: "Styled on its own", at: "below", kind: "text" },
                  { text: "</span>", label: "Closing tag" },
                  { text: " Journals</h1>", label: "" },
                ]}
              />
            </div>
          ) : (
            <div className="fade-in flex w-full flex-col items-center gap-10" key="r">
              <Code size={34} lines={["<h1>Create <span>Amazing</span> Journals</h1>"]} />
              <div className="slide-card px-16 py-12">
                <h1 className="mp-h1 !text-[84px]">
                  Create <span className="mp-hl rounded-lg">Amazing</span> Journals
                </h1>
              </div>
              <Callout>
                Custom styling is applied without impacting the rest of the heading.
              </Callout>
            </div>
          )}
        </div>
      </Slide>
    ),
  },
  /* div vs span */
  {
    title: "Div vs. span",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M6}>
        <Title kicker="Compare" size="md">
          Div vs. span
        </Title>
        <div className="rise mt-8 grid grid-cols-2 gap-10">
          {[
            {
              tag: "<div>",
              name: "div",
              use: "Groups larger blocks of HTML content for styling and positioning.",
              level: "Block-level element",
              hot: true,
            },
            {
              tag: "<span>",
              name: "span",
              use: "Primarily wraps text for custom styling.",
              level: "Inline-level element",
              hot: false,
            },
          ].map((c) => (
            <div
              key={c.name}
              className={`flex h-[600px] flex-col justify-between px-12 py-12 ${
                c.hot
                  ? "rounded-[90px_28px_28px_28px] bg-[image:var(--gradient-red)] text-white shadow-[0_40px_60px_-30px_var(--primary)]"
                  : "slide-ink-card rounded-[28px_90px_28px_28px] bg-ink text-white"
              }`}
            >
              <div>
                <div className="slide-display text-[96px] font-extrabold leading-none">
                  {c.name}
                </div>
                <div className="slide-mono mt-3 text-[40px] font-bold opacity-80">{c.tag}</div>
              </div>
              <div className="text-[34px] leading-snug">{c.use}</div>
              <div className="slide-kicker !text-[24px] text-white/80">{c.level}</div>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  /* Quill homepage anatomy */
  {
    title: "Quill homepage",
    steps: 4,
    render: (s, n) => {
      const marks: QMarks[] = [
        { nav: { tag: "Navbar", c: C.struct }, hero: { tag: "Hero", c: C.nav } },
        { features: { tag: "Features", c: C.section } },
        { cta: { tag: "CTA", c: C.article }, footer: { tag: "Footer", c: C.aside } },
        { sp1: { tag: "span", c: C.struct }, sp2: { tag: "span", c: C.struct } },
      ];
      const items = ["Navbar", "Hero", "Features", "CTA", "Footer", "span"];
      const active = [[0, 1], [2], [3, 4], [5]][s]!;
      return (
        <Slide n={n} module={M6}>
          <div className="grid grid-cols-[840px_1fr] gap-14">
            <div>
              <Title kicker="A real page" size="sm">
                Quill homepage
              </Title>
              <div className="mt-4">
                <QuillView m={marks[s]!} off={OFFS[Math.min(s, 2)]!} />
              </div>
            </div>
            <div className="flex flex-col justify-center gap-5 pt-20">
              {items.map((t, i) => (
                <div
                  key={t}
                  className="flex items-center gap-5 transition-opacity duration-500"
                  style={{ opacity: active.includes(i) ? 1 : 0.2 }}
                >
                  <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-primary text-[28px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="slide-display text-[44px] font-bold">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </Slide>
      );
    },
  },

  /* ----------------------------- semantic HTML ----------------------------- */
  {
    title: "Semantic HTML",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="Containers & semantic HTML"
        title="Semantic HTML"
        items={["Containers", "Semantic elements", "Semantic elements vs. the div element"]}
        icon={<Layers />}
      />
    ),
  },
  /* box analogy → tags */
  {
    title: "Containers need meaning",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M6}>
        <Title
          kicker="Back to the analogy"
          size="md"
          lead={
            s === 0
              ? "Six div elements: containers with no meaning."
              : "Semantic elements are labelled containers."
          }
        >
          Containers need meaning
        </Title>
        <div className="fade-in mt-8 grid grid-cols-3 gap-x-14 gap-y-8" key={s}>
          {(s === 0
            ? ["<div>", "<div>", "<div>", "<div>", "<div>", "<div>"]
            : ["<header>", "<nav>", "<main>", "<section>", "<aside>", "<footer>"]
          ).map((l, i) => (
            <Crate key={i} label={l} hue={HUES[i]!} />
          ))}
        </div>
        <div className="slide-kicker mt-6 text-center text-primary">
          {s === 0 ? "Not very helpful" : "A lot more helpful"}
        </div>
      </Slide>
    ),
  },
  /* definition + benefits */
  {
    title: "What is semantic HTML?",
    steps: 3,
    render: (s, n) => {
      const cards = [
        [
          "Accessibility",
          "Helps users with disabilities who rely on screen readers and other assistive technology.",
        ],
        ["SEO", "Improves search rankings by helping search engines index page content better."],
        [
          "Cleaner code",
          "Creates clean, structured code that you and other developers can understand more easily.",
        ],
      ] as const;
      return (
        <Slide n={n} module={M6}>
          <Title
            kicker="Meaningful"
            size="md"
            lead="Using HTML elements that describe the type of content they contain."
          >
            Semantic HTML
          </Title>
          <div className="mt-10 grid grid-cols-3 gap-8">
            {cards.map(([t, d], i) => (
              <div
                key={t}
                className="slide-card flex h-[480px] flex-col gap-6 px-10 py-12 transition-opacity duration-500"
                style={{ opacity: i <= s ? 1 : 0.08 }}
              >
                <span className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[image:var(--gradient-red)] text-[40px] font-bold text-white">
                  {i + 1}
                </span>
                <div className="slide-display text-[52px] font-extrabold">{t}</div>
                <div className="text-[30px] leading-snug text-muted-foreground">{d}</div>
              </div>
            ))}
          </div>
        </Slide>
      );
    },
  },
  /* wireframe build */
  {
    title: "Semantic elements in a wireframe",
    steps: 4,
    render: (s, n) => {
      const info: [string, string, string][][] = [
        [],
        [["<body>", C.struct, "Everything visible on the page."]],
        [
          ["<header>", C.struct, "Introductory content: logos, navigation and headings."],
          ["<main>", C.struct, "The main content of the page — one per page."],
          ["<footer>", C.struct, "Contact details, related links and copyright."],
        ],
        [
          ["<nav>", C.nav, "Navigation menu, typically containing links."],
          [
            "<article>",
            C.article,
            "Self-contained content: a blog post, news article, product card or comment.",
          ],
          ["<aside>", C.aside, "Tangentially related content: sidebars, adverts or quotes."],
          ["<section>", C.section, "Thematic grouping of content, usually with a heading."],
        ],
      ] as never;
      return (
        <Slide n={n} module={M6}>
          <div className="grid grid-cols-[900px_1fr] gap-12">
            <Wire s={s} />
            <div className="flex flex-col justify-center gap-5">
              {s === 0 ? (
                <div className="fade-in">
                  <div className="slide-kicker mb-3 text-primary">Wireframe</div>
                  <div className="slide-display text-[48px] font-extrabold leading-tight">
                    A simple visual guide to a page’s structure — without design details.
                  </div>
                </div>
              ) : (
                <>
                  <div className="slide-kicker text-primary">Semantic elements</div>
                  {info[s]!.map(([t, c, d]) => (
                    <div
                      key={t}
                      className="fade-in rounded-[28px_12px_12px_12px] border-[3px] bg-white px-7 py-5"
                      style={{ borderColor: c }}
                    >
                      <div className="slide-mono text-[32px] font-bold" style={{ color: c }}>
                        {t}
                      </div>
                      <div className="mt-1 text-[24px] leading-snug">{d}</div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </Slide>
      );
    },
  },
  /* skeleton variants */
  {
    title: "Semantic page structure",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M6}>
        <div className="grid grid-cols-[900px_1fr] gap-12">
          <Skeleton v={(["full", "side", "simple"] as const)[s]!} />
          <div className="flex flex-col justify-center gap-6">
            <div className="slide-kicker text-primary">
              {["The structure", "Placement varies", "Keep it simple"][s]}
            </div>
            <div className="fade-in slide-display text-[50px] font-extrabold leading-tight" key={s}>
              {
                [
                  "A simple diagram showing the semantic elements.",
                  "Where each element goes depends on the layout of the page.",
                  "Most web apps follow a simple structure and won’t use every semantic element on one page.",
                ][s]
              }
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* semantic vs div */
  {
    title: "Semantic elements vs. the div element",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M6}>
        <Title kicker="Which one?" size="md">
          Semantic elements vs. the div element
        </Title>
        <div className="mt-6 grid grid-cols-2 gap-12">
          <div>
            <div className="slide-display text-[52px] font-extrabold" style={{ color: C.struct }}>
              Semantic elements
            </div>
            <div className="text-[28px] leading-snug">
              Provide meaningful structure, typically used for significant sections.
            </div>
          </div>
          <div>
            <div className="slide-display text-[52px] font-extrabold" style={{ color: C.section }}>
              The div element
            </div>
            <div className="text-[28px] leading-snug">
              Generic containers, typically used for smaller groups of content.
            </div>
          </div>
        </div>
        <div className="rise mt-8">
          <Rg
            tag="<footer>"
            c={C.struct}
            w={6}
            fs={28}
            className="rounded-[40px_16px_16px_16px] px-10 pb-10 pt-16 text-white"
            style={{ background: "oklch(0.2 0.012 20)" }}
          >
            <Rg
              tag="<div> links"
              c={C.section}
              w={5}
              fs={22}
              className="grid grid-cols-4 gap-6 px-6 pb-6 pt-12 text-[24px]"
              style={{ background: "rgba(255,255,255,.06)" }}
            >
              {[
                ["Product", "Pricing", "Templates"],
                ["Company", "Careers", "Press"],
                ["Resources", "Help centre", "Community"],
                ["Learn", "Guides", "Webinars"],
              ].map(([h, a, b]) => (
                <div key={h} className="flex flex-col gap-2">
                  <b className="text-[26px]">{h}</b>
                  <span className="opacity-70">{a}</span>
                  <span className="opacity-70">{b}</span>
                </div>
              ))}
            </Rg>
            <Rg
              tag="<div> bottom bar"
              c={C.section}
              w={5}
              fs={22}
              className="mt-5 flex justify-between px-6 pb-4 pt-12 text-[24px] opacity-90"
              style={{ background: "rgba(255,255,255,.06)" }}
            >
              <span>© 2026 Orbit</span>
              <span>English</span>
              <span>Terms &amp; Privacy</span>
            </Rg>
          </Rg>
        </div>
      </Slide>
    ),
  },
  /* Quill semantic mapping */
  {
    title: "Quill homepage — semantic structure",
    steps: 3,
    render: (s, n) => {
      const marks: QMarks[] = [
        {
          header: { tag: "<header>", c: C.struct },
          nav: { tag: "<nav>", c: C.nav },
          hero: { tag: "<section>", c: C.section },
        },
        {
          main: { tag: "<main>", c: C.struct },
          features: { tag: "<section>", c: C.section },
          f1: { tag: "<div>", c: C.div },
          f2: { tag: "<div>", c: C.div },
          f3: { tag: "<div>", c: C.div },
        },
        {
          main: { tag: "<main>", c: C.struct },
          cta: { tag: "<section>", c: C.section },
          footer: { tag: "<footer>", c: C.struct },
        },
      ];
      const lines = [
        "<header>",
        "  <nav>…</nav>",
        "  <section>…</section>",
        "</header>",
        "<main>",
        "  <section>",
        "    <div>…</div>",
        "    <div>…</div>",
        "    <div>…</div>",
        "  </section>",
        "  <section>…</section>",
        "</main>",
        "<footer>…</footer>",
      ];
      const hl = [
        [0, 1, 2, 3],
        [4, 5, 6, 7, 8, 9],
        [4, 10, 11, 12],
      ][s]!;
      return (
        <Slide n={n} module={M6}>
          <div className="grid grid-cols-[840px_1fr] gap-12">
            <div>
              <Title kicker="Semantic structure" size="sm">
                Quill homepage
              </Title>
              <div className="mt-4">
                <QuillView m={marks[s]!} off={OFFS[s]!} />
              </div>
            </div>
            <div className="flex flex-col justify-center pt-24">
              <Code size={27} lines={lines} hl={hl} />
            </div>
          </div>
        </Slide>
      );
    },
  },
];
