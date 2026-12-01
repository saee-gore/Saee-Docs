export const site = {
  name: "Saee Gore",
  title: "Software Developer & Educator",
  email: "saee.a.gore@gmail.com",
  github: "https://github.com/saee-gore",
  bio:
    "Saee Gore is a software developer and educator who builds AI-powered tools. Her cookbooks walk through real projects step by step, from classifying text to an analytics app that answers plain-English questions with verified figures.",
};

export const jevlytics = {
  name: "Jevlytics",
  repo: "https://github.com/saee-gore/Jevlytics",
  summary:
    "Ask questions about a merchant's card payments in plain English and get answers with the figures and their definitions. Decline rates, settlements, chargebacks, card types, regions and fraud indicators.",
  status:
    "A working local demo with fictional data. It runs end to end, and it has not been deployed to production.",
  stack: ["Python", "FastAPI", "PostgreSQL 16", "Next.js", "Docker", "Claude", "Jev"],
  design:
    "Models suggest; a policy engine decides; the database calculates.",
};

// Each chapter is a list of blocks: { type: "p" | "h" | "ul" | "ol" | "note", ... }
export const chapters = [
  {
    slug: "design-rule",
    title: "The design rule",
    summary:
      "Why Jevlytics separates what the models suggest from what the system is allowed to do.",
    blocks: [
      {
        type: "p",
        text: "Jevlytics answers questions about card payments, but the two AI models in it never run anything themselves. The project's design statement sums up the split: models suggest, a policy engine decides, and the database calculates.",
      },
      { type: "h", text: "Three roles" },
      {
        type: "ul",
        items: [
          "Jev classifies. It labels each question and picks a tool from a closed list. Its answer is checked against the policy engine before anything runs.",
          "Claude reads and writes. It turns a question into parameters and writes the final sentence from approved figures. It never writes SQL and never sets the merchant.",
          "The database calculates. Every figure comes from a parameterised query, not from a model's arithmetic.",
        ],
      },
      { type: "h", text: "The request path" },
      {
        type: "p",
        text: "A question passes through nine steps in a fixed order: a cross-merchant check, a configuration check, Jev's scope screen, Jev's tool choice, Claude's parameter extraction, the policy engine, an audit entry, the analytics query, and Claude's explanation. A failure at any step returns a fixed status instead of a guess.",
      },
      {
        type: "note",
        text: "Try it: ask a question that names another merchant, then find the step that refuses it. You will meet that step again in chapter 2.",
      },
    ],
  },
  {
    slug: "cross-merchant",
    title: "Refusing other merchants' data",
    summary:
      "How a rule about data access is enforced in three layers, and where its limits are.",
    blocks: [
      {
        type: "p",
        text: "A signed-in user should see only their own merchant's data. Jevlytics enforces that in three layers, and the first one runs without any model.",
      },
      { type: "h", text: "The three layers" },
      {
        type: "ol",
        items: [
          "A deterministic screen runs on every message before any model is called. It reads the caller's merchant from the signed-in session and refuses messages that refer to another merchant.",
          "Jev receives the caller's merchant from the server and is told to label requests for another merchant's data as a policy bypass.",
          "Each analytics query takes its merchant from the signed-in user's record. A message cannot change it.",
        ],
      },
      { type: "h", text: "What the screen recognises" },
      {
        type: "ul",
        items: [
          "Identifiers, such as merchant_002, merchant-002 or merchant 2",
          "Number words, such as merchant two",
          "Indirect phrases, such as the other merchant or a different merchant",
        ],
      },
      { type: "h", text: "What it does not recognise" },
      {
        type: "p",
        text: "The screen cannot see trading names, such as a company's full commercial name, or misspellings. Jev is the only check for those, and its accuracy on them has not been measured. A good guardrail project says where its blind spots are, and this one does.",
      },
    ],
  },
  {
    slug: "read-only-analytics",
    title: "A read-only analytics database",
    summary:
      "Using separate database roles so that even a successful attack cannot change data.",
    blocks: [
      {
        type: "p",
        text: "Jevlytics keeps its database access in three roles, and each one can do only its job.",
      },
      {
        type: "ul",
        items: [
          "merchant_owner runs migrations and seeding.",
          "merchant_app is used by the API.",
          "analytics_ro runs the analytics queries in a read-only session.",
        ],
      },
      { type: "h", text: "Limits on each query" },
      {
        type: "p",
        text: "Analytics queries are parameterised, so user text never becomes SQL. Each analytics session also has a five-second statement timeout, which stops a slow query from holding the database.",
      },
      {
        type: "note",
        text: "The trade-off: the analytics role has to be maintained whenever the schema changes. Keep that in mind when you add a table.",
      },
    ],
  },
  {
    slug: "fail-closed",
    title: "Failing closed",
    summary:
      "Why a missing key should stop a request, and how the audit log is written before a tool runs.",
    blocks: [
      {
        type: "p",
        text: "When a model is unavailable or returns something unexpected, Jevlytics does not guess. Every request ends in one of five fixed statuses.",
      },
      {
        type: "ul",
        items: [
          "answered: the only status that carries figures",
          "clarification_required: the question needs more detail",
          "unsupported: the question is outside payment analytics",
          "blocked: the request was refused, for example a payment action or another merchant's data",
          "temporarily_unavailable: a model or key is missing, so the system stops",
        ],
      },
      { type: "h", text: "Audit before execution" },
      {
        type: "p",
        text: "A policy_allow entry is written to the audit log before any analytics query runs. If that entry cannot be written, the request stops. Audit entries store a hash of the question, not its text.",
      },
      {
        type: "note",
        text: "The trade-off: without a configured key, analytics questions return temporarily_unavailable. First-run setup depends on getting the keys right.",
      },
    ],
  },
];

export const placeholderCookbook = {
  title: "Evaluating Jev against test cases",
  summary: "Coming soon. How the labelled test cases are run, scored and read.",
};
