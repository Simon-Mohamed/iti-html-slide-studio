import { Folder, Link2, Monitor, Terminal } from "lucide-react";
import { Callout, Mark, Notes, Slide, Split, Title } from "./parts";
import { FlowArrow, ModuleOpener, PathBar, Tree, TopicDivider } from "./visuals";
import type { SlideDef } from "./slides";

const M3 = "03 · Hyperlinks & attributes";

export const MODULE_03: SlideDef[] = [
  /* 77 — module opener (red) */
  {
    title: "Hyperlinks & attributes",
    steps: 1,
    render: (_s, n) => (
      <ModuleOpener n={n} num="03" kicker="Module 03" title={<>Hyperlinks &amp; attributes</>} />
    ),
  },
  /* 78 — file paths divider (ink) */
  {
    title: "File paths",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="File paths, hyperlinks & attributes"
        title="File paths"
        items={[
          "Text & graphical based computers",
          "Directory structure",
          "Absolute & relative file paths",
        ]}
        icon={<Link2 />}
      />
    ),
  },
  /* 79 — how computers have developed: a timeline */
  {
    title: "How computers have developed",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title
          kicker="A short history"
          size="md"
          lead="The way we interact with computers has changed a lot."
        >
          How computers have developed
        </Title>
        <div className="rise mt-12 flex items-center gap-6">
          <div className="slide-card flex h-[360px] w-[520px] flex-col items-center justify-center gap-6 text-center">
            <Terminal className="h-[130px] w-[130px] text-primary" />
            <div className="slide-display text-[52px] font-extrabold">Text-based</div>
          </div>
          <FlowArrow label="1970s – 80s" />
          <div className="flex h-[360px] w-[520px] flex-col items-center justify-center gap-6 rounded-[90px_28px_28px_28px] bg-[image:var(--gradient-red)] text-center text-white shadow-[0_40px_60px_-30px_var(--primary)]">
            <Monitor className="h-[130px] w-[130px]" />
            <div className="slide-display text-[52px] font-extrabold">Graphical</div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* 80 — text-based computers (ink terminal) */
  {
    title: "Text-based computers",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M3}>
        <Split
          asideWidth={560}
          aside={
            <Title
              kicker="Command line"
              size="md"
              lead="Users interacted with computers using text-based interfaces."
            >
              Text-based computers
            </Title>
          }
        >
          <div className="slide-prompt fade-in relative px-12 py-10 text-[34px] leading-[1.7]">
            <span className="code-tag absolute right-8 top-8 !text-[22px]">Command line</span>
            {[
              "Welcome back, student.",
              "",
              "$ ls",
              "documents  music  notes.txt",
              "$ cd documents",
              "$ open report.txt",
            ].map((l, i) => (
              <div key={i} className="t-v whitespace-pre">
                {l || " "}
              </div>
            ))}
            <div className="t-v mt-2 whitespace-pre">
              $ <span className="inline-block h-[1em] w-[0.6em] translate-y-[0.15em] bg-current" />
            </div>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 81 — graphical computers */
  {
    title: "Graphical computers",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title
          kicker="Windows and icons"
          size="sm"
          lead="Personal computers have a graphical user interface, which lets users visually interact with graphical elements."
        >
          Graphical computers
        </Title>
        <div className="fade-in mt-8 flex h-[420px] items-center justify-between rounded-[90px_28px_28px_28px] bg-gradient-to-br from-[oklch(0.7_0.16_25)] via-primary to-[oklch(0.3_0.1_24)] px-14 shadow-[0_40px_60px_-30px_var(--primary)]">
          <Mark label="Window" side="left">
            <div className="w-[1060px] overflow-hidden rounded-2xl bg-white shadow-2xl">
              <div className="flex h-[44px] items-center gap-3 bg-muted px-5">
                <i className="h-[14px] w-[14px] rounded-full bg-primary" />
                <i className="h-[14px] w-[14px] rounded-full bg-border" />
                <i className="h-[14px] w-[14px] rounded-full bg-border" />
                <span className="ml-4 text-[20px] text-muted-foreground">Documents</span>
              </div>
              <div className="grid grid-cols-[220px_1fr]">
                <div className="flex flex-col gap-2 bg-secondary p-4">
                  {["Recent", "Desktop", "Documents", "Downloads"].map((t) => (
                    <span
                      key={t}
                      className="rounded-lg px-3 py-1 text-[22px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1 p-4">
                  {["Fitness", "Languages", "Personal", "Work"].map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-3 border-b border-border py-2 text-[24px]"
                    >
                      <Folder className="h-[26px] w-[26px] fill-primary/15 text-primary" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Mark>
          <Mark label="Icons" side="left">
            <div className="flex flex-col gap-4 p-4">
              {["Documents", "Images", "Projects"].map((t) => (
                <div key={t} className="flex flex-col items-center gap-1 text-white">
                  <Folder className="h-[60px] w-[60px] fill-white/30" />
                  <span className="text-[22px]">{t}</span>
                </div>
              ))}
            </div>
          </Mark>
        </div>
      </Slide>
    ),
  },
  /* 82 — directory structure */
  {
    title: "Directory structure",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Split
          asideWidth={600}
          align="start"
          aside={
            <div>
              <Title
                kicker="Folders"
                size="sm"
                lead="A hierarchical structure that organises and stores files and directories."
              >
                Directory structure
              </Title>
              <div className="mt-10">
                <Notes
                  items={[
                    {
                      n: "▲",
                      title: "Root",
                      text: "The top of the structure — everything lives inside it.",
                    },
                    {
                      n: "▢",
                      title: "Folders",
                      text: "Also called directories. They can hold files and other folders.",
                    },
                  ]}
                />
              </div>
            </div>
          }
        >
          <div className="flex h-full flex-col justify-between">
            <div className="fade-in">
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
            </div>
            <PathBar>Computer / Users / student / Desktop / my-site / index.html</PathBar>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 83 — absolute file paths */
  {
    title: "Absolute file paths",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Split
          asideWidth={600}
          align="start"
          aside={
            <div>
              <Title
                kicker="Starting from the top"
                size="sm"
                lead="An absolute file path gives the location of a file or directory starting at the root directory."
              >
                Absolute file paths
              </Title>
              <Callout className="mt-10 !text-[30px]">
                Most useful when navigating on a computer.
              </Callout>
            </div>
          }
        >
          <div className="flex h-full flex-col justify-between">
            <div className="fade-in">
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
            </div>
            <PathBar>Computer/Users/student/Desktop/my-site/index.html</PathBar>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 84 — relative file paths */
  {
    title: "Relative file paths",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Split
          asideWidth={600}
          align="start"
          aside={
            <div>
              <Title
                kicker="Starting from here"
                size="sm"
                lead="A relative file path gives the location of a file or directory in relation to your current working directory."
              >
                Relative file paths
              </Title>
              <div className="mt-8 flex flex-col gap-6">
                <Notes
                  items={[
                    {
                      n: "★",
                      title: "Current working directory",
                      text: "my-site — where we are working right now.",
                    },
                  ]}
                />
                <Callout className="!text-[28px]">
                  Most useful in web development, where we often want the location of a file
                  relative to where we are working.
                </Callout>
              </div>
            </div>
          }
        >
          <div className="fade-in">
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
          </div>
        </Split>
      </Slide>
    ),
  },
];
