import type { ReactNode } from "react";
import { Code2, FileText, Globe, Keyboard, Pencil, Terminal, Type, Wrench } from "lucide-react";
import {
  Anatomy,
  Browser,
  Callout,
  Card,
  Code,
  JournalPage,
  LearnPage,
  Mark,
  Slide,
  Split,
  Tag,
  Title,
  Zoom,
} from "./parts";
import { ModuleOpener, TopicDivider } from "./visuals";
import type { SlideDef } from "./slides";

const M2 = "02 · HTML text";

const chip = (t: string) => <span className="pill !text-[26px]">{t}</span>;

function HierarchyRow({ show, code, chips }: { show: boolean; code: string; chips?: ReactNode }) {
  return (
    <div
      className="grid grid-cols-[500px_1fr] items-center gap-6 py-[7px] transition-opacity duration-300"
      style={{ opacity: show ? 1 : 0 }}
    >
      <Code lines={[code]} size={34} className="!rounded-[40px_14px_14px_14px] !px-8 !py-3" />
      <div className="flex flex-wrap items-center gap-3">{chips}</div>
    </div>
  );
}

export const MODULE_02: SlideDef[] = [
  /* 38 — module opener (red) */
  {
    title: "HTML text",
    steps: 1,
    render: (_s, n) => <ModuleOpener n={n} num="02" kicker="Module 02" title="HTML text" />,
  },
  /* 39 — headings divider (ink) */
  {
    title: "Headings",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="HTML text"
        title="Headings"
        items={["How headings are used", "The heading tag", "Heading hierarchy"]}
        icon={<Type />}
      />
    ),
  },
  /* 40–41 — what are headings? */
  {
    title: "What are headings?",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={440}
          gap={50}
          aside={
            <Title
              kicker="Structure"
              size="sm"
              lead="Headings break up the different sections of a webpage."
            >
              What are headings?
            </Title>
          }
        >
          <div className="fade-in" key={s}>
            <Zoom z={0.78} width={1500} style={{ marginLeft: "auto" }}>
              <Browser url="pixelpath.example">
                <LearnPage
                  part={s === 0 ? "hero" : "section"}
                  marks={
                    s === 0 ? { h1: "Main heading" } : { h2: "Section heading", h3: "Sub heading" }
                  }
                />
              </Browser>
            </Zoom>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 42–43 — the heading tag */
  {
    title: "The heading tag",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        {s === 0 ? (
          <div className="fade-in flex h-full flex-col">
            <Title kicker="Syntax" size="md">
              The heading tag
            </Title>
            <div className="flex flex-1 items-center">
              <Anatomy
                size={108}
                parts={[
                  { text: "<h", label: "Heading", at: "below" },
                  { text: "1", label: "Level or hierarchy", at: "below" },
                  { text: ">", label: "Opening tag" },
                  { text: " Get Started ", label: "Content", kind: "text" },
                  { text: "</h1>", label: "Closing tag" },
                ]}
              />
            </div>
          </div>
        ) : (
          <Split
            asideWidth={520}
            aside={
              <div>
                <Title kicker="Syntax" size="md">
                  The heading tag
                </Title>
                <Callout className="mt-10">There are 6 different heading tags.</Callout>
              </div>
            }
          >
            <div className="fade-in">
              <Code
                lines={[1, 2, 3, 4, 5, 6].map((i) => `<h${i}>Heading ${i}</h${i}>`)}
                size={48}
              />
            </div>
          </Split>
        )}
      </Slide>
    ),
  },
  /* 44–50 — heading hierarchy */
  {
    title: "Heading hierarchy",
    steps: 7,
    render: (s, n) => {
      const showTable = s === 0 || s === 2 || s === 4 || s === 6;
      return (
        <Slide n={n} module={M2}>
          <Split
            asideWidth={440}
            gap={50}
            align="start"
            aside={
              <Title
                kicker="Structure"
                size="sm"
                lead="Headings are used to achieve a clear and logical structure."
              >
                Heading hierarchy
              </Title>
            }
          >
            {showTable ? (
              <div className="fade-in relative pl-[84px]" key="table">
                <HierarchyRow
                  show
                  code="<h1>Heading 1</h1>"
                  chips={
                    <>
                      {chip("Highest level · main title")}
                      <span className="pill is-solid !text-[26px]">Only used once!</span>
                    </>
                  }
                />
                <HierarchyRow
                  show={s >= 2}
                  code="<h2>Heading 2</h2>"
                  chips={chip("Heading that groups content")}
                />
                <HierarchyRow
                  show={s >= 4}
                  code="<h3>Heading 3</h3>"
                  chips={chip("Subheadings with decreasing importance")}
                />
                <HierarchyRow show={s >= 4} code="<h4>Heading 4</h4>" />
                <HierarchyRow show={s >= 4} code="<h5>Heading 5</h5>" />
                <HierarchyRow show={s >= 4} code="<h6>Heading 6</h6>" />
                {s >= 6 && (
                  <div className="absolute bottom-3 left-0 top-3 flex w-[64px] flex-col items-center">
                    <div className="w-[8px] flex-1 rounded bg-gradient-to-b from-primary to-primary/15" />
                    <span className="h-0 w-0 border-x-[22px] border-t-[30px] border-x-transparent border-t-primary/25" />
                    <span
                      className="slide-kicker absolute left-[-4px] top-[18%] !text-[20px] text-primary"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      Decreasing importance
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="fade-in" key={s}>
                <Code
                  lines={[
                    s === 1
                      ? "<h1>Learn to build the web</h1>"
                      : s === 3
                        ? "<h2>Everything you need to practise</h2>"
                        : "<h3>Practice labs</h3>",
                  ]}
                  size={34}
                  className="mb-8 !rounded-[40px_14px_14px_14px] !py-4"
                />
                <Zoom z={0.78} width={1500} style={{ marginLeft: "auto" }}>
                  <Browser url="pixelpath.example">
                    <LearnPage
                      part={s === 1 ? "hero" : "section"}
                      marks={
                        s === 1
                          ? { h1: "Main heading" }
                          : s === 3
                            ? { h2: "Section heading" }
                            : { h3: "Sub heading" }
                      }
                    />
                  </Browser>
                </Zoom>
              </div>
            )}
          </Split>
        </Slide>
      );
    },
  },
  /* 51–53 — spot the headings */
  {
    title: "Headings in a real homepage",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={440}
          gap={50}
          aside={
            <Title kicker="Daftar journal app" size="md">
              Spot the headings
            </Title>
          }
        >
          <div className="fade-in" key={s}>
            <Zoom z={0.78} width={1500} style={{ marginLeft: "auto" }}>
              <Browser url="daftar.example">
                {s === 0 && <JournalPage part="hero" marks={{ h1: "Heading 1" }} />}
                {s === 1 && (
                  <JournalPage part="section" marks={{ h2: "Heading 2", h3: "Heading 3" }} />
                )}
                {s === 2 && <JournalPage part="cta" marks={{ h2: "Heading 2" }} />}
              </Browser>
            </Zoom>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 54 — paragraphs divider (ink) */
  {
    title: "Paragraphs",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="HTML text"
        title="Paragraphs"
        items={["Where paragraphs are used", "The paragraph tag"]}
        icon={<Type />}
      />
    ),
  },
  /* 55–57 — what are paragraphs? */
  {
    title: "What are paragraphs?",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={440}
          gap={50}
          aside={
            <Title
              kicker="Text"
              size="sm"
              lead="Paragraphs are structural text units that group together related ideas."
            >
              What are paragraphs?
            </Title>
          }
        >
          <div className="fade-in" key={s}>
            <Zoom z={0.78} width={1500} style={{ marginLeft: "auto" }}>
              <Browser url={s === 2 ? "privacy.example" : "pixelpath.example"}>
                {s === 0 && <LearnPage part="hero" marks={{ p1: "Single sentence paragraph" }} />}
                {s === 1 && <LearnPage part="section" marks={{ p2: "Multi-sentence paragraph" }} />}
                {s === 2 && (
                  <div className="mp" style={{ padding: "40px 70px" }}>
                    <h2 className="mp-h2" style={{ fontSize: 40, textAlign: "left" }}>
                      How we use your data
                    </h2>
                    <div className="mt-8 flex flex-col gap-10">
                      {[
                        "We keep the information you give us, such as your name and email, only for as long as your account is active. You can ask us to remove it at any time.",
                        "We never sell personal details to other companies. When we work with a partner, we share only what is needed for the service to run.",
                        "If this policy changes, we will tell you by email before the new version applies, so you always have time to review it.",
                      ].map((t, i) => (
                        <Mark
                          key={i}
                          label={i === 0 ? "Multiple paragraphs" : undefined}
                          side="right"
                        >
                          <p
                            className="mp-p"
                            style={{ maxWidth: "none", textAlign: "left", fontSize: 25 }}
                          >
                            {t}
                          </p>
                        </Mark>
                      ))}
                    </div>
                  </div>
                )}
              </Browser>
            </Zoom>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 58 — the paragraph tag (ink, key syntax) */
  {
    title: "The paragraph tag",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M2}>
        <div className="flex h-full flex-col">
          <Title kicker="Syntax" size="md">
            The paragraph tag
          </Title>
          <div className="fade-in flex flex-1 items-center">
            <Anatomy
              size={116}
              parts={[
                { text: "<p>", label: "Paragraph opening tag" },
                { text: " Paragraph text ", label: "Paragraph content", kind: "text" },
                { text: "</p>", label: "Paragraph closing tag" },
              ]}
            />
          </div>
        </div>
      </Slide>
    ),
  },
  /* 59–61 — spot the paragraphs */
  {
    title: "Paragraphs in a real homepage",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={440}
          gap={50}
          aside={
            <Title kicker="Daftar journal app" size="md">
              Spot the paragraphs
            </Title>
          }
        >
          <div className="fade-in" key={s}>
            <Zoom z={0.78} width={1500} style={{ marginLeft: "auto" }}>
              <Browser url="daftar.example">
                {s === 0 && <JournalPage part="hero" marks={{ p1: "Paragraph" }} />}
                {s === 1 && <JournalPage part="section" marks={{ p2: "Paragraph" }} />}
                {s === 2 && <JournalPage part="footer" marks={{ p3: "Paragraph" }} />}
              </Browser>
            </Zoom>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 62 — lists divider (ink) */
  {
    title: "Lists",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="HTML text"
        title="Lists"
        items={["Ordered lists", "Unordered lists", "Nested lists"]}
        icon={<Type />}
      />
    ),
  },
  /* 63 — list types: side-by-side contrast */
  {
    title: "List types",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title
          kicker="Two kinds"
          size="md"
          lead="There are 2 list types in HTML, used for different purposes."
        >
          List types
        </Title>
        <div className="rise mt-10 grid grid-cols-2 gap-10">
          {[
            { name: "Ordered", kind: "Numbered", ord: true },
            { name: "Unordered", kind: "Bulleted", ord: false },
          ].map(({ name, kind, ord }) => (
            <div
              key={name}
              className={`flex h-[480px] flex-col justify-between p-12 ${
                ord
                  ? "rounded-[90px_28px_28px_28px] bg-[image:var(--gradient-red)] text-white shadow-[0_40px_60px_-30px_var(--primary)]"
                  : "slide-card !rounded-[28px_90px_28px_28px]"
              }`}
            >
              <div className="flex flex-col gap-5">
                {[260, 380, 320].map((w, i) => (
                  <div key={i} className="flex items-center gap-6">
                    {ord ? (
                      <span className="w-[52px] font-mono text-[42px] font-bold">{i + 1}.</span>
                    ) : (
                      <span className="mx-[16px] h-[20px] w-[20px] rounded-full bg-primary" />
                    )}
                    <span
                      className={`h-[20px] rounded-full ${ord ? "bg-white/45" : "bg-border"}`}
                      style={{ width: w }}
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="slide-display text-[56px] font-extrabold leading-none">{name}</div>
                <div className="slide-body-lg mt-2 opacity-75">{kind}</div>
              </div>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  /* 64 — ordered list */
  {
    title: "Ordered list",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={440}
          gap={50}
          aside={
            <Title
              kicker="Numbers"
              size="sm"
              lead="A list with numbers that presents items in a clear and organised way."
            >
              Ordered list
            </Title>
          }
        >
          <Zoom z={0.82} width={1400} style={{ marginLeft: "auto" }}>
            <Browser url="publish-guide.example">
              <div className="mp" style={{ padding: "40px 80px 50px" }}>
                <h2 className="mp-h2" style={{ fontSize: 40, textAlign: "left" }}>
                  Publish your first page
                </h2>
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
          </Zoom>
        </Split>
      </Slide>
    ),
  },
  /* 65 — ordered list tags (ink, code) */
  {
    title: "Ordered list tags",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M2}>
        <Split
          asideWidth={520}
          aside={
            <div>
              <Title kicker="Syntax" size="md">
                Ordered list tags
              </Title>
              <Callout className="mt-10">
                List items are indented and nested inside the list tag.
              </Callout>
            </div>
          }
        >
          <Code
            size={46}
            guides
            lines={[
              "<ol>",
              "  <li>Cairo</li>",
              "  <li>Alexandria</li>",
              "  <li>Aswan</li>",
              "</ol>",
            ]}
            tags={{ 0: "list opening tag", 1: "list item", 4: "list closing tag" }}
          />
        </Split>
      </Slide>
    ),
  },
  /* 66 — unordered list */
  {
    title: "Unordered list",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={440}
          gap={50}
          aside={
            <Title
              kicker="Bullets"
              size="sm"
              lead="A list with bullet points that presents items in an easy-to-read way."
            >
              Unordered list
            </Title>
          }
        >
          <Zoom z={0.82} width={1400} style={{ marginLeft: "auto" }}>
            <Browser url="starter-kit.example">
              <div className="mp" style={{ padding: "40px 80px 50px" }}>
                <h2 className="mp-h2" style={{ fontSize: 40, textAlign: "left" }}>
                  What you need to start
                </h2>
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
          </Zoom>
        </Split>
      </Slide>
    ),
  },
  /* 67 — unordered list tags (ink, code) */
  {
    title: "Unordered list tags",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M2}>
        <Split
          asideWidth={520}
          aside={
            <div>
              <Title kicker="Syntax" size="md">
                Unordered list tags
              </Title>
              <Callout className="mt-10">Same list items — only the outer tag changes.</Callout>
            </div>
          }
        >
          <Code
            size={46}
            guides
            lines={["<ul>", "  <li>Tomato</li>", "  <li>Basil</li>", "  <li>Cheese</li>", "</ul>"]}
            tags={{ 0: "list opening tag", 1: "list item", 4: "list closing tag" }}
          />
        </Split>
      </Slide>
    ),
  },
  /* 68 — nested lists */
  {
    title: "Nested lists",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={500}
          aside={
            <div>
              <Title kicker="A list within a list" size="md">
                Nested lists
              </Title>
              <Callout className="mt-10">
                The inner list lives inside a list item of the outer list.
              </Callout>
            </div>
          }
        >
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
        </Split>
      </Slide>
    ),
  },
  /* 69 — nested list combinations: a 2×2 matrix */
  {
    title: "Nested list combinations",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Mix and match" size="md">
          Nested list combinations
        </Title>
        <div className="rise mt-8 grid grid-cols-[220px_1fr_1fr] gap-x-7 gap-y-6">
          <div />
          {["Ordered inside", "Unordered inside"].map((h) => (
            <div key={h} className="slide-kicker text-center !text-[22px] text-primary">
              2nd level · {h}
            </div>
          ))}
          {[
            ["1st level", "Ordered", "ol"],
            ["1st level", "Unordered", "ul"],
          ].map(([lv, name, outer]) => (
            <div key={name} className="contents">
              <div className="flex flex-col justify-center">
                <div className="slide-kicker kicker-muted !text-[18px]">{lv}</div>
                <div className="slide-display text-[44px] font-extrabold">{name}</div>
              </div>
              {["ol", "ul"].map((inner) => {
                const Outer = outer as "ol" | "ul";
                const Inner = inner as "ol" | "ul";
                const cls = (t: string) => (t === "ol" ? "list-decimal" : "list-disc");
                return (
                  <Card key={inner} className="flex h-[250px] items-center">
                    <Outer className={`${cls(outer as string)} pl-10 text-[32px] leading-[1.5]`}>
                      <li>
                        Item
                        <Inner className={`${cls(inner)} pl-10 text-[28px] text-muted-foreground`}>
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
  /* 70–71 — spot the lists */
  {
    title: "Lists in a real homepage",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={440}
          gap={50}
          aside={
            <Title kicker="Daftar journal app" size="md">
              Spot the lists
            </Title>
          }
        >
          <div className="fade-in" key={s}>
            <Zoom z={0.78} width={1500} style={{ marginLeft: "auto" }}>
              <Browser url="daftar.example">
                {s === 0 ? (
                  <JournalPage
                    part="hero"
                    marks={{ navlist: "Unordered list", cta: "Unordered list" }}
                  />
                ) : (
                  <JournalPage
                    part="footer"
                    marks={{ social: "Unordered list", links: "Unordered list" }}
                  />
                )}
              </Browser>
            </Zoom>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 72 — comments divider (ink) */
  {
    title: "Comments",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="HTML text"
        title="Comments"
        items={["The purpose of comments", "Comment syntax"]}
        icon={<Type />}
      />
    ),
  },
  /* 73 — what are comments? */
  {
    title: "What are comments?",
    steps: 1,
    render: (_s, n) => {
      const cards: [ReactNode, string, string, string][] = [
        [
          <Pencil key="a" className="h-[64px] w-[64px]" />,
          "Notes to self",
          "“To-do” placeholders, useful as reminders for future actions.",
          "<!-- Add the buttons here later -->",
        ],
        [
          <FileText key="b" className="h-[64px] w-[64px]" />,
          "Documentation",
          "Explanatory notes for when you revisit your own code, or for others looking at it.",
          "<!-- Icons link to social media -->",
        ],
      ];
      return (
        <Slide n={n} module={M2}>
          <Title
            kicker="Notes in code"
            size="md"
            lead="Notes inside an HTML document that are not displayed in the browser."
          >
            What are comments?
          </Title>
          <div className="rise mt-10 grid grid-cols-2 gap-10">
            {cards.map(([icon, name, text, code]) => (
              <Card key={name} className="flex h-[440px] flex-col gap-5">
                <span className="text-primary">{icon}</span>
                <div className="slide-display text-[50px] font-extrabold leading-none">{name}</div>
                <div className="text-[30px] leading-[1.4] text-muted-foreground">{text}</div>
                <div className="mt-auto">
                  <Code
                    lines={[code]}
                    size={26}
                    className="!rounded-[36px_14px_14px_14px] !px-8 !py-4"
                  />
                </div>
              </Card>
            ))}
          </div>
        </Slide>
      );
    },
  },
  /* 74 — comment syntax (ink) */
  {
    title: "Comment syntax",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M2}>
        <Title kicker="Syntax" size="md">
          Comment syntax
        </Title>
        <div className="fade-in mt-4">
          <Anatomy
            size={100}
            parts={[
              { text: "<!--", label: "Opening delimiter" },
              { text: " This is a comment ", label: "Comment text", kind: "text" },
              { text: "-->", label: "Closing delimiter" },
            ]}
          />
          <div className="slide-kicker mt-2 text-center !text-[28px] text-primary-soft">
            Not an HTML element
          </div>
          <div className="mt-12 flex items-center justify-center gap-24">
            {[
              ["Mac shortcut", "⌘", "/"],
              ["Windows shortcut", "Ctrl", "/"],
            ].map(([os, k1, k2]) => (
              <div key={os} className="flex items-center gap-7">
                <Keyboard
                  className="h-[60px] w-[60px] text-primary"
                  style={{ color: "color-mix(in oklab, var(--primary) 70%, white)" }}
                />
                <div>
                  <div className="slide-kicker !text-[20px] opacity-70">{os}</div>
                  <div className="mt-3 flex items-center gap-4 text-ink">
                    <span className="keycap">{k1}</span>
                    <span className="slide-mono text-[38px] font-bold text-white">+</span>
                    <span className="keycap">{k2}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Slide>
    ),
  },
  /* 75 — DevTools divider (ink) */
  {
    title: "Chrome DevTools",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="HTML text"
        title="Chrome DevTools"
        items={["What are Chrome DevTools", "How to use Chrome DevTools"]}
        icon={<Wrench />}
      />
    ),
  },
  /* 76 — what are Chrome DevTools? */
  {
    title: "What are Chrome DevTools?",
    steps: 1,
    render: (_s, n) => {
      const items: [ReactNode, string][] = [
        [<Code2 key="a" className="h-[72px] w-[72px]" />, "See the page’s underlying HTML and CSS"],
        [<Terminal key="b" className="h-[72px] w-[72px]" />, "View and interact with JavaScript"],
        [<Globe key="c" className="h-[72px] w-[72px]" />, "Information about network requests"],
      ];
      return (
        <Slide n={n} module={M2}>
          <Split
            asideWidth={620}
            aside={
              <Title
                kicker="Browser toolbox"
                size="sm"
                lead="A set of web development tools built into the Chrome browser that lets developers inspect, debug and profile web apps."
              >
                What are Chrome DevTools?
              </Title>
            }
          >
            <div className="rise flex flex-col gap-6">
              {items.map(([icon, text], i) => (
                <div
                  key={text}
                  className={`flex items-center gap-8 px-10 py-9 ${
                    i === 0
                      ? "rounded-[90px_28px_28px_28px] bg-[image:var(--gradient-red)] text-white shadow-[0_40px_60px_-30px_var(--primary)]"
                      : "slide-card !rounded-[28px]"
                  }`}
                >
                  <span className={i === 0 ? "text-white" : "text-primary"}>{icon}</span>
                  <div className="slide-display text-[40px] font-bold leading-[1.2]">{text}</div>
                </div>
              ))}
            </div>
          </Split>
        </Slide>
      );
    },
  },
];

void Tag;
