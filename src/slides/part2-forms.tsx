import type { ReactNode } from "react";
import { Callout, Code, Notes, Slide, Split, Title } from "./parts";
import { ModuleOpener, TopicDivider } from "./visuals";
import {
  Field,
  FmButton,
  FmCheck,
  FmInput,
  FmRadio,
  FmSelect,
  FmTextarea,
  FormCard,
  Pair,
  Request,
  UrlBar,
} from "./forms";
import type { SlideDef } from "./slides";

const M5 = "05 · HTML forms";

const FULL = [
  '<form action="/api/v1/journals" method="post">',
  '  <label for="main-title">Journal Title</label>',
  '  <input id="main-title" type="text" name="title" placeholder="Enter title" />',
  '  <label for="journal-category">Journal Category</label>',
  '  <select id="journal-category" name="category">',
  '    <option value="task">Task</option>',
  '    <option value="note">Note</option>',
  '    <option value="idea">Idea</option>',
  "  </select>",
  '  <label for="journal-entry">Journal Entry</label>',
  '  <textarea id="journal-entry" name="entry" rows="5" cols="30"></textarea>',
  '  <button type="submit">Submit</button>',
  "</form>",
];

function MiniForm({ filled = false }: { filled?: boolean }) {
  return (
    <FormCard title="New journal entry">
      <Field label="Journal Title">
        <FmInput {...(filled ? { value: "Car washing" } : {})} placeholder="Enter title" />
      </Field>
      <Field label="Journal Category">
        <FmSelect value={filled ? "Idea" : "Task"} />
      </Field>
      <Field label="Journal Entry">
        <FmTextarea
          {...(filled ? { value: "A car wash that serves coffee while you wait" } : {})}
          height={80}
        />
      </Field>
      <FmButton>Submit</FmButton>
    </FormCard>
  );
}

function Step({ n, text }: { n: number; text: string }) {
  return (
    <div className="flex items-center gap-5">
      <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-primary text-[28px] font-bold text-white">
        {n}
      </span>
      <span className="text-[30px] font-semibold">{text}</span>
    </div>
  );
}

export const PART2_FORMS: SlideDef[] = [
  {
    title: "HTML forms",
    steps: 1,
    render: (_s, n) => (
      <ModuleOpener
        n={n}
        num="05"
        kicker="Module 05"
        title="HTML forms"
        items={[
          "The form tag",
          "GET and POST",
          "Inputs, labels and attributes",
          "Textarea, select and button",
          "Checkboxes and radios",
        ]}
      />
    ),
  },
  /* form tag, 3 steps */
  {
    title: "The form tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Split
          asideWidth={500}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Collecting user input"
                size="md"
                lead={
                  [
                    "A form wraps every control the user fills in.",
                    "action: where the data is sent.",
                    "method: how it is sent.",
                  ][s]
                }
              >
                The form tag
              </Title>
            </div>
          }
        >
          <div className="flex flex-col gap-8">
            <Code
              size={30}
              hl={s === 0 ? [0, 2] : s === 1 ? [1] : [1]}
              lines={
                s === 0
                  ? ["<form", "  <!-- form elements -->", "</form>"]
                  : [
                      '<form action="/api/v1/journals" method="post">',
                      "  <!-- form elements -->",
                      "</form>",
                    ]
              }
            />
            {s >= 1 && (
              <div className="fade-in flex gap-5">
                <span className="slide-mono rounded-full bg-primary px-8 py-3 text-[30px] font-bold text-white">
                  action="/api/v1/journals"
                </span>
                {s >= 2 && (
                  <span className="slide-mono rounded-full bg-ink px-8 py-3 text-[30px] font-bold text-white">
                    method="post"
                  </span>
                )}
              </div>
            )}
          </div>
        </Split>
      </Slide>
    ),
  },
  /* http methods */
  {
    title: "HTTP methods",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M5}>
        <Title
          kicker="The method attribute"
          size="md"
          lead="The method describes what we want to do with the data."
        >
          Four HTTP methods
        </Title>
        <div className="rise mt-10 grid grid-cols-4 gap-6">
          {[
            ["GET", "Read data", "Visible in the URL", true],
            ["POST", "Send data", "Hidden in the request", true],
            ["PUT", "Update data", "Not used by HTML forms", false],
            ["DELETE", "Remove data", "Not used by HTML forms", false],
          ].map(([m, a, b, on]) => (
            <div
              key={m as string}
              className={`flex h-[420px] flex-col justify-between px-9 py-9 ${
                on
                  ? "rounded-[70px_24px_24px_24px] bg-[image:var(--gradient-red)] text-white"
                  : "slide-card !rounded-[70px_24px_24px_24px] text-muted-foreground"
              }`}
            >
              <span className="slide-mono text-[56px] font-extrabold">{m as string}</span>
              <div>
                <div className="font-display text-[40px] font-bold">{a as string}</div>
                <div className="mt-2 text-[24px] opacity-80">{b as string}</div>
              </div>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  /* GET vs POST request diagrams */
  {
    title: "GET and POST requests",
    steps: 2,
    render: (s, n) => {
      const post = s === 1;
      return (
        <Slide tone="ink" n={n} module={M5}>
          <Title kicker="What the server receives" size="md">
            {post ? "POST sends data in the body" : "GET puts data in the URL"}
          </Title>
          <div className="fade-in mt-10 grid grid-cols-[1fr_1fr] gap-10" key={s}>
            <Code
              size={32}
              lines={
                post
                  ? [
                      '<form method="post" action="/history">',
                      '  <input type="book" name="Maus" />',
                      "</form>",
                    ]
                  : [
                      '<form method="get" action="/history">',
                      '  <input type="book" name="Maus" />',
                      "</form>",
                    ]
              }
            />
            {post ? (
              <Request
                head="POST /history"
                lines={["Content-Type: form data", "", <Pair key="p" name="book" value="Maus" />]}
              />
            ) : (
              <div className="flex flex-col gap-6">
                <Request head="GET request" lines={["GET /history?book=Maus"]} />
                <UrlBar>
                  <span>mysite.com</span>/history<b>?book=Maus</b>
                </UrlBar>
              </div>
            )}
          </div>
          <Callout className="mt-10">
            {post
              ? "Use POST to create or change data, and for private values."
              : "Use GET to read data, like searching."}
          </Callout>
        </Slide>
      );
    },
  },
  /* get vs post summary: two examples */
  {
    title: "GET vs POST at a glance",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M5}>
        <Title kicker="Same fields, different delivery" size="md">
          GET vs POST at a glance
        </Title>
        <div className="rise mt-8 grid grid-cols-2 gap-10">
          {(["get", "post"] as const).map((m) => (
            <div key={m} className="slide-card flex flex-col gap-6 px-10 py-9">
              <div className="slide-kicker text-primary">{m.toUpperCase()}</div>
              <Code
                size={28}
                lines={[`method="${m}"`, 'action="/history"', 'type="movie"', 'name="Unbroken"']}
              />
              <div className="slide-mono text-[28px] font-semibold">
                {m === "get" ? "/history?movie=Unbroken" : "body → movie=Unbroken"}
              </div>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  /* input types */
  {
    title: "Input types",
    steps: 4,
    render: (s, n) => {
      const types = [
        ["text", "Any single line of text", <FmInput key="a" placeholder="Enter title" />],
        ["password", "Characters are hidden", <FmInput key="b" value="••••••••" />],
        ["email", "Must look like an email", <FmInput key="c" value="you@quill.com" />],
        ["date", "Opens a date picker", <FmInput key="d" value="12 / 10 / 2026" />],
      ] as [string, string, ReactNode][];
      const [t, d, v] = types[s]!;
      return (
        <Slide n={n} module={M5}>
          <Split
            asideWidth={720}
            gap={60}
            aside={
              <div>
                <Title
                  kicker="The input tag"
                  size="md"
                  lead="One tag, many behaviours — chosen by the type attribute."
                >
                  Input types
                </Title>
                <div className="mt-8 flex flex-wrap gap-3">
                  {types.map(([x], i) => (
                    <span
                      key={x}
                      className={`slide-mono rounded-full px-6 py-2 text-[28px] font-bold ${i === s ? "bg-primary text-white" : "bg-secondary text-muted-foreground"}`}
                    >
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            }
          >
            <div className="fade-in flex flex-col gap-8" key={s}>
              <Code size={42} lines={[`<input type="${t}">`]} />
              <div className="slide-card px-10 py-10">
                <FormCard>
                  <Field label={t}>{v}</Field>
                </FormCard>
              </div>
              <Callout>{d}</Callout>
            </div>
          </Split>
        </Slide>
      );
    },
  },
  /* name attribute */
  {
    title: "The name attribute",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Title
          kicker="Naming the data"
          size="md"
          lead="The name identifies each value when the form is sent."
        >
          The name attribute
        </Title>
        <div className="mt-10 grid grid-cols-[1fr_90px_1fr] items-center gap-6">
          <Code
            size={30}
            lines={[
              '<input type="text" name="title" />',
              '<input type="email" name="email" />',
              '<input type="password" name="user-password" />',
              '<input type="text" name="name" />',
            ]}
          />
          <div className="flex justify-center opacity-90" style={{ opacity: s >= 1 ? 1 : 0.1 }}>
            <span className="text-[70px] text-primary">→</span>
          </div>
          <div
            className="flex flex-col gap-4 transition-opacity duration-500"
            style={{ opacity: s >= 1 ? 1 : 0.1 }}
          >
            <Pair name="title" value="Car washing" />
            <Pair name="email" value="you@quill.com" />
            <Pair name="user-password" value="••••••" />
            <Pair name="name" value="Daniel" />
          </div>
        </div>
      </Slide>
    ),
  },
  /* attribute gallery */
  {
    title: "Input attributes",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M5}>
        <Title kicker="Tuning an input" size="md">
          Input attributes
        </Title>
        <div className="rise mt-4 grid grid-cols-2 gap-6">
          {(
            [
              [
                "placeholder",
                'placeholder="Enter title"',
                <FmInput key="1" placeholder="Enter title" />,
                "Hint text shown while the field is empty",
              ],
              [
                "maxlength",
                'maxlength="10"',
                <FmInput key="2" value="Car washin" />,
                "Limits how many characters can be typed",
              ],
              [
                "required",
                "required",
                <FmInput key="3" bad placeholder="Required" />,
                "The form can’t be submitted while empty",
              ],
              [
                "disabled",
                "disabled",
                <FmInput key="4" off value="Read only" />,
                "The user can’t edit or focus the field",
              ],
            ] as [string, string, ReactNode, string][]
          ).map(([name, code, vis, text]) => (
            <div key={name} className="slide-card flex flex-col gap-3 px-9 py-5">
              <div className="slide-kicker text-primary">{name}</div>
              <Code size={22} lines={[`<input type="text" ${code} />`]} />
              {vis}
              <div className="text-[26px] leading-snug">{text}</div>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  /* min/max */
  {
    title: "Limits: length and range",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M5}>
        <Title kicker="Validating on the page" size="md">
          Limits: length and range
        </Title>
        <div className="rise mt-10 grid grid-cols-2 gap-10">
          <div className="flex flex-col gap-6">
            <div className="slide-kicker">Text length</div>
            <Code
              size={28}
              lines={[
                '<input type="text" name="title"',
                '  minlength="3" maxlength="10" required />',
              ]}
            />
            <Callout>Between 3 and 10 characters.</Callout>
          </div>
          <div className="flex flex-col gap-6">
            <div className="slide-kicker">Number range</div>
            <Code size={28} lines={['<input type="number" name="age"', '  min="18" max="30" />']} />
            <Callout>From 18 up to 30.</Callout>
          </div>
        </div>
      </Slide>
    ),
  },
  /* label */
  {
    title: "Label",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Split
          asideWidth={820}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Accessible forms"
                size="md"
                lead="A label names its input. Matching for and id connect them."
              >
                The label tag
              </Title>
              <div className="mt-8">
                <Code
                  size={23}
                  hl={s === 1 ? [0, 1] : []}
                  lines={[
                    '<input id="main-title" type="text"',
                    '  name="title" placeholder="Enter title" />',
                    '<label for="main-title">Journal Title</label>',
                  ]}
                />
              </div>
            </div>
          }
        >
          <FormCard>
            <Field label="Journal Title">
              <FmInput placeholder="Enter title" focus={s === 1} />
            </Field>
            <Callout className="!text-[28px]">
              {s === 0
                ? "Label and input are written separately."
                : "Clicking the label focuses the input."}
            </Callout>
          </FormCard>
        </Split>
      </Slide>
    ),
  },
  /* textarea */
  {
    title: "Textarea",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M5}>
        <Split
          asideWidth={900}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Multi-line text"
                size="md"
                lead="rows sets the height, cols sets the width."
              >
                The textarea tag
              </Title>
              <div className="mt-8">
                <Code
                  size={23}
                  lines={[
                    '<textarea id="journal-entry" name="entry"',
                    '  rows="5" cols="30"></textarea>',
                    '<label for="journal-entry">Journal Entry</label>',
                  ]}
                />
              </div>
            </div>
          }
        >
          <FormCard>
            <Field label="Journal Entry">
              <FmTextarea value="A car wash that serves coffee while you wait" height={260} />
            </Field>
          </FormCard>
        </Split>
      </Slide>
    ),
  },
  /* select */
  {
    title: "Select",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Split
          asideWidth={900}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Pick one from a list"
                size="md"
                lead="Each option has a value that is sent and text that is shown."
              >
                The select tag
              </Title>
              <div className="mt-8">
                <Code
                  size={23}
                  hl={s === 1 ? [3] : []}
                  lines={[
                    '<select id="journal-category" name="category">',
                    '  <option value="task">Task</option>',
                    '  <option value="note">Note</option>',
                    '  <option value="idea">Idea</option>',
                    "</select>",
                    '<label for="journal-category">Journal Category</label>',
                  ]}
                />
              </div>
            </div>
          }
        >
          <FormCard>
            <Field label="Journal Category">
              <FmSelect
                value={s === 0 ? "Task" : "Idea"}
                open
                options={["Task", "Note", "Idea"]}
                on={s === 0 ? "Task" : "Idea"}
              />
            </Field>
            {s === 1 && <Pair name="category" value="idea" />}
          </FormCard>
        </Split>
      </Slide>
    ),
  },
  /* button */
  {
    title: "Button",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Title
          kicker="Sending the form"
          size="md"
          lead={
            s === 0
              ? "A button of type submit sends the form."
              : "A link navigates; a button submits."
          }
        >
          The button tag
        </Title>
        <div className="mt-10">
          {s === 0 ? (
            <div className="fade-in grid grid-cols-2 gap-10">
              <Code size={28} lines={["<button> Submit </button>"]} />
              <Code size={28} lines={['<button type="submit">', "  Submit", "</button>"]} />
            </div>
          ) : (
            <div className="fade-in grid grid-cols-2 gap-10">
              <div className="slide-card flex flex-col items-start gap-4 px-10 py-6">
                <Code size={24} lines={['<a href="register">Get Started</a>']} />
                <FmButton link>Get Started</FmButton>
                <div className="text-[28px]">Goes to another page.</div>
              </div>
              <div className="slide-card flex flex-col items-start gap-4 px-10 py-6">
                <Code size={24} lines={['<button type="submit">Submit</button>']} />
                <FmButton>Submit</FmButton>
                <div className="text-[28px]">Sends the form data.</div>
              </div>
            </div>
          )}
        </div>
      </Slide>
    ),
  },
  /* put together, 3 steps */
  {
    title: "Putting it together",
    steps: 3,
    render: (s, n) => (
      <Slide tone="ink" n={n} module={M5}>
        <Title kicker="The finished form" size="md">
          Putting it together
        </Title>
        <div className="mt-6 grid grid-cols-[1250px_1fr] gap-10">
          <Code
            size={24}
            lines={FULL}
            hl={s === 0 ? [0, 12] : s === 1 ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [11]}
          />
          <div className="fade-in" key={s}>
            <MiniForm />
          </div>
        </div>
      </Slide>
    ),
  },
  /* submitted data */
  {
    title: "What gets submitted",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Title kicker="From the screen to the server" size="md">
          What gets submitted
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_120px_1fr] items-center gap-6">
          <MiniForm filled />
          <div
            className="flex flex-col items-center gap-3 text-primary"
            style={{ opacity: s >= 1 ? 1 : 0.1 }}
          >
            <span className="text-[90px] leading-none">→</span>
            <span className="slide-kicker !text-[18px]">Submit</span>
          </div>
          <div className="transition-opacity duration-500" style={{ opacity: s >= 1 ? 1 : 0.1 }}>
            <Request
              head="POST /api/v1/journals"
              size={30}
              lines={[
                <Pair key="1" name="title" value="Car washing" />,
                <Pair key="2" name="category" value="idea" />,
                <Pair key="3" name="entry" value="A car wash that serves coffee while you wait" />,
              ]}
            />
          </div>
        </div>
      </Slide>
    ),
  },
  /* checkbox */
  {
    title: "Checkboxes",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Split
          asideWidth={1000}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Choose any number"
                size="md"
                lead="Each checkbox has its own name and its own label."
              >
                Checkboxes
              </Title>
              <div className="mt-8">
                <Code
                  size={26}
                  lines={[
                    '<input id="topping-1" type="checkbox" name="pineapple">',
                    '<label for="topping-1">Pineapple</label>',
                    '<input id="topping-2" type="checkbox" name="corn">',
                    '<label for="topping-2">Corn</label>',
                    '<input id="topping-3" type="checkbox" name="olives">',
                    '<label for="topping-3">Olives</label>',
                  ]}
                />
              </div>
            </div>
          }
        >
          <FormCard title="Pizza toppings">
            <FmCheck label="Pineapple" on={s >= 1} />
            <FmCheck label="Corn" />
            <FmCheck label="Olives" on={s >= 1} />
          </FormCard>
        </Split>
      </Slide>
    ),
  },
  /* radio */
  {
    title: "Radio buttons",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M5}>
        <Split
          asideWidth={1000}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Choose exactly one"
                size="md"
                lead="Radios share one name. The value says which was picked."
              >
                Radio buttons
              </Title>
              <div className="mt-8">
                <Code
                  size={26}
                  lines={[
                    '<input id="small" type="radio" name="size" value="s">',
                    '<label for="small">Small</label>',
                    '<input id="medium" type="radio" name="size" value="m" />',
                    '<label for="medium">Medium</label>',
                    '<input id="large" type="radio" name="size" value="l" />',
                    '<label for="large">Large</label>',
                  ]}
                />
              </div>
            </div>
          }
        >
          <FormCard title="Pizza size">
            <FmRadio label="Small" on={s === 0} />
            <FmRadio label="Medium" on={s === 1} />
            <FmRadio label="Large" />
            <Pair name="size" value={s === 0 ? "s" : "m"} />
          </FormCard>
        </Split>
      </Slide>
    ),
  },
  /* recap */
  {
    title: "Forms recap",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M5}>
        <Title kicker="Module 05 recap" size="md">
          Forms at a glance
        </Title>
        <div className="rise mt-8">
          <Notes
            compact
            items={[
              { n: 1, title: "form", text: "action says where, method says how." },
              { n: 2, title: "input", text: "type, name, placeholder, required, min and max." },
              { n: 3, title: "label", text: "for matches the input id." },
              { n: 4, title: "textarea · select", text: "Multi-line text and a list of options." },
              { n: 5, title: "button", text: 'type="submit" sends the form.' },
              { n: 6, title: "checkbox · radio", text: "Many choices, or exactly one." },
            ]}
          />
        </div>
      </Slide>
    ),
  },
];
