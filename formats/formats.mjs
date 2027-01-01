// Reads, checks and exports OpenVenture and OpenBlueprint files against the schemas beside this file.
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const HERE = dirname(fileURLToPath(import.meta.url));
export const VERSION = "0.1";
export const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
export const readSchema = (format, name) => readJson(`${HERE}/${format}/schema/${VERSION}/${name}.schema.json`);

const ajv = new Ajv2020({ allErrors: true, strict: true, strictRequired: false, strictTypes: false });
addFormats(ajv);
const CHECKS = {
  venture: ajv.compile(readSchema("openventure", "venture")),
  portfolio: ajv.compile(readSchema("openventure", "portfolio")),
  blueprint: ajv.compile(readSchema("openblueprint", "blueprint")),
};

/** Which of the three files this is: "portfolio", "venture" or "blueprint". */
export function kindOf(doc) {
  if (doc?.openblueprint !== undefined) return "blueprint";
  return doc?.apps !== undefined ? "portfolio" : "venture";
}

// Shapes of real keys. looksRandom catches other long random-looking strings.
const SECRET_SHAPES = [
  /\b[srp]k_(live|test)_[A-Za-z0-9]{8,}/,
  /\bsk-[A-Za-z0-9_-]{16,}/,
  /\bwhsec_[A-Za-z0-9+/=]{8,}/,
  /\b(gh[pousr]_|github_pat_|glpat-|xox[abprs]-)[A-Za-z0-9_-]{8,}/,
  /\bA(KI|SI)A[A-Z0-9]{16}\b/,
  /\bAIza[A-Za-z0-9_-]{20,}/,
  /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\./,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /:\/\/[^\s/:@]+:[^\s/@]+@/,
];
const looksRandom = (text) =>
  (text.match(/[A-Za-z0-9_-]{32,}/g) ?? []).some((t) => /[a-z]/.test(t) && /[A-Z]/.test(t) && (t.match(/[0-9]/g) ?? []).length >= 4);
const looksSecret = (text) => SECRET_SHAPES.some((shape) => shape.test(text)) || looksRandom(text);

function walk(node, visit, path = "") {
  visit(node, path);
  if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) walk(value, visit, `${path}/${key}`);
  }
}
const isObject = (node) => node !== null && typeof node === "object" && !Array.isArray(node);

// Fields that point at something else in the same file, and the list they point into.
const POINTERS = {
  portfolio: { sources: "sources" },
  venture: { sources: "sources", customers: "customers", channels: "marketing/channels", against: "positioning/alternatives" },
  blueprint: {
    sources: "sources",
    role: "roles",
    roles: "roles",
    ownedBy: "roles",
    screens: "screens",
    service: "services",
    storedIn: "services",
    hostedOn: "services",
    runsOn: "services",
    replaces: "services",
    neededIn: "environments",
    presentIn: "environments",
    appliesIn: "environments",
    onIn: "environments",
    environment: "environments",
    registeredWith: "services",
    dnsWith: "services",
    deployedBy: "services",
    connectedTo: "services",
    through: "services",
    setWith: "services",
    receives: "data",
    redirectsTo: "domains",
    workflows: "workflows",
    signedWith: "variables",
  },
};
// The ids a pointer field holds, or undefined when the field is a list of things rather than of ids.
function idsIn(value) {
  if (typeof value === "string") return [value];
  return Array.isArray(value) && value.every((v) => typeof v === "string") ? value : undefined;
}
function pointerTargets(doc, kind) {
  return Object.fromEntries(
    Object.entries(POINTERS[kind]).map(([field, where]) => {
      const list = where.split("/").reduce((node, key) => node?.[key], doc);
      return [field, { where, ids: new Set((list ?? []).map((item) => item.id ?? item.name)) }];
    }),
  );
}

function checkPointers(doc, kind, add) {
  const targets = pointerTargets(doc, kind);
  const { extensions, apps, ...own } = doc; // apps in a portfolio have their own lists
  walk(own, (node, path) => {
    if (!isObject(node)) return;
    for (const [field, { where, ids }] of Object.entries(targets)) {
      for (const id of idsIn(node[field]) ?? []) {
        if (!ids.has(id)) add("error", "broken-pointer", `${path}/${field}`, `"${id}" is not in ${where}`);
      }
    }
    if (node.starts && node.ends && node.starts > node.ends) add("error", "dates-reversed", path, "starts after it ends");
    if (node.basis === "observed" && !node.sources?.length && !node.note) add("warning", "observed-without-source", path, "observed, but no source or note says where");
  });
}

const SOLD_DIRECTLY = ["subscription", "usage", "credits", "one-time"];
const sellsDirectly = (venture) => venture.business?.takesMoney === "yes" && venture.business.models.some((m) => SOLD_DIRECTLY.includes(m));

function checkVenture(venture, add) {
  checkPointers(venture, "venture", add);
  const keys = new Set((venture.metrics ?? []).map((m) => m.key));
  venture.strategy?.goals?.forEach((goal, i) => {
    if (goal.metric && !keys.has(goal.metric)) add("warning", "goal-without-metric", `/strategy/goals/${i}/metric`, `no metric "${goal.metric}" is recorded yet`);
  });
  if (venture.customers?.length && !venture.customers.some((c) => c.priority === "primary")) {
    add("warning", "no-primary-customer", "/customers", "no customer is marked primary");
  }
  const onSale = (venture.pricing?.plans ?? []).some((p) => p.state === "on-sale" && (p.contactSales || p.prices.some((x) => x.money.amount > 0)));
  if (sellsDirectly(venture) && !onSale) add("warning", "nothing-to-buy", "/business/takesMoney", "says it takes money, but no paid plan is on sale");
}

// Frameworks put variables with these prefixes into the code every visitor downloads.
const SENT_TO_BROWSER = /^(NEXT_PUBLIC_|VITE_|PUBLIC_|EXPO_PUBLIC_|NUXT_PUBLIC_|REACT_APP_|VUE_APP_|GATSBY_)/;
const NAMES_A_SECRET = /(secret|password|(api|private|secret|access|signing)[ _-]?key|(access|api|auth|bearer)[ _-]?token)s?$/i;

// Needed somewhere, looked for, and not found there.
function checkPresent(item, label, path, rule, add) {
  const missing = item.presentIn ? (item.neededIn ?? []).filter((id) => !item.presentIn.includes(id)) : [];
  if (missing.length) add("warning", rule, path, `${label} is needed in ${missing.join(", ")} but was not found there`);
}

function checkBlueprint(blueprint, add) {
  checkPointers(blueprint, "blueprint", add);
  if (!blueprint.workflows?.length) add("warning", "no-workflow", "/workflows", "does not say what anyone can get done with it");
  blueprint.workflows?.forEach((w, i) => {
    if (w.state !== "retired" && !w.acceptance?.length) add("warning", "no-acceptance", `/workflows/${i}`, `nothing says how to tell "${w.name}" works`);
  });
  const names = new Set();
  blueprint.variables?.forEach((v, i) => {
    if (names.has(v.name)) add("error", "duplicate-variable", `/variables/${i}/name`, `"${v.name}" is listed twice`);
    names.add(v.name);
    checkPresent(v, v.name, `/variables/${i}`, "variable-missing", add);
    if (v.secret && SENT_TO_BROWSER.test(v.name)) {
      add("error", "secret-in-browser", `/variables/${i}/name`, `${v.name} is marked secret, but its prefix sends the value to every visitor`);
    }
  });
  blueprint.webhooks?.forEach((w, i) => {
    checkPresent(w, `the "${w.id}" webhook`, `/webhooks/${i}`, "webhook-missing", add);
    if (!w.signedWith) add("warning", "webhook-unsigned", `/webhooks/${i}`, "nothing says how the app knows the message is real");
  });
  blueprint.services?.forEach((s, i) => {
    const setIn = new Map(); // setting name -> environments it is already set for; "all" when it names none
    s.settings?.forEach((setting, j) => {
      const at = `/services/${i}/settings/${j}`;
      if (typeof setting.value === "string" && NAMES_A_SECRET.test(setting.name)) {
        add("error", "looks-like-a-secret", at, `"${setting.name}" sounds like a key or password; list its name in variables instead`);
      }
      const before = setIn.get(setting.name) ?? [];
      const now = setting.appliesIn ?? ["all"];
      if (before.length && (before.includes("all") || now.includes("all") || now.some((id) => before.includes(id)))) {
        add("error", "setting-conflict", at, `"${setting.name}" is set more than once for the same environment`);
      }
      setIn.set(setting.name, [...before, ...now]);
    });
  });
}

// What only shows when the business file and the build file are read together.
function checkTogether(venture, blueprint, add) {
  if (venture.id !== blueprint.id) add("error", "different-app", "/technical", `points to the file of "${blueprint.id}"`);
  if (!sellsDirectly(venture)) return;
  const payments = new Set((blueprint.services ?? []).filter((s) => s.does === "payments" && s.state !== "planned").map((s) => s.id));
  if (!payments.size) add("warning", "no-payment-service", "/business/takesMoney", "says it takes money, but its blueprint has no payment service in use");
  const testing = (blueprint.environments ?? []).some((e) => e.kind === "production" && e.modes?.some((m) => m.mode === "test" && payments.has(m.service)));
  if (testing) add("warning", "payments-in-test", "/business/takesMoney", "says it takes money, but payments are in test mode in production");
}

function checkText(doc, add) {
  walk(doc, (node, path) => {
    if (typeof node === "string" && looksSecret(node)) add("error", "looks-like-a-secret", path, "looks like a key or password; write its name, never its value");
    if (!Array.isArray(node)) return;
    const seen = new Set();
    node.forEach((item, i) => {
      if (typeof item?.id !== "string") return;
      if (seen.has(item.id)) add("error", "duplicate-id", `${path}/${i}/id`, `"${item.id}" is used twice`);
      seen.add(item.id);
    });
  });
}

const explain = ({ message, params }) => {
  const detail = params.additionalProperty ?? params.propertyName ?? params.allowedValues?.join(", ");
  return detail ? `${message}: ${detail}` : message;
};

/** Check a parsed file. `dir` is the folder its pointers to other files start from. */
export function validate(doc, { dir = process.cwd() } = {}) {
  const findings = [];
  const add = (level, rule, path, message) => {
    findings.push({ level, rule, path: path || "/", message });
  };
  const done = () => ({ ok: !findings.some((f) => f.level === "error"), findings });
  const kind = kindOf(doc);

  checkText(doc, add);
  const version = doc?.openblueprint ?? doc?.openventure;
  if (typeof version === "string" && version !== VERSION) {
    add("error", "version", kind === "blueprint" ? "/openblueprint" : "/openventure", `written for version ${version}; this checker knows ${VERSION}`);
    return done();
  }
  if (!CHECKS[kind](doc)) {
    for (const e of CHECKS[kind].errors) if (e.keyword !== "if") add("error", "schema", e.instancePath, explain(e));
    return done();
  }

  // Follow a pointer to another file. Problems inside that file are reported under its name.
  const open = (file, wanted, at, fileDir, report) => {
    const path = resolve(fileDir, file);
    if (!existsSync(path)) return report("error", "missing-file", at, `${file} does not exist`);
    let other;
    try {
      other = readJson(path);
    } catch (error) {
      return report("error", "unreadable-file", at, `${file}: ${error.message}`);
    }
    if (kindOf(other) !== wanted) return report("error", "wrong-file", at, `${file} is a ${kindOf(other)} file, not a ${wanted} file`);
    return { other, path };
  };
  const followTechnical = (venture, fileDir, report) => {
    const file = venture.technical?.path;
    const found = file && open(file, "blueprint", "/technical/path", fileDir, report);
    if (!found) return;
    const inner = validate(found.other, { dir: dirname(found.path) });
    for (const f of inner.findings) findings.push({ ...f, path: `${file}#${f.path}` });
    if (inner.ok) checkTogether(venture, found.other, report);
  };

  if (kind === "blueprint") {
    checkBlueprint(doc, add);
    const file = doc.business?.path;
    const found = file && open(file, "venture", "/business/path", dir, add);
    if (found && found.other?.id !== doc.id) add("error", "different-app", "/business", `points to the file of "${found.other?.id}"`);
  }
  if (kind === "venture") {
    checkVenture(doc, add);
    followTechnical(doc, dir, add);
  }
  if (kind === "portfolio") {
    checkPointers(doc, "portfolio", add);
    const ids = new Set();
    doc.apps.forEach((entry, i) => {
      let app = entry;
      if (entry.file) {
        const found = open(entry.file, "venture", `/apps/${i}/file`, dir, add);
        if (!found) return;
        app = found.other;
        for (const f of validate(app, { dir: dirname(found.path) }).findings) {
          findings.push({ ...f, path: f.path.includes("#") ? f.path : `${entry.file}#${f.path}` });
        }
      } else {
        const addHere = (level, rule, path, message) => add(level, rule, `/apps/${i}${path}`, message);
        checkVenture(app, addHere);
        followTechnical(app, dir, addHere);
      }
      if (ids.has(app?.id)) add("error", "duplicate-app", `/apps/${i}`, `"${app.id}" is listed twice`);
      ids.add(app?.id);
    });
    doc.relationships?.forEach((r, i) => {
      for (const end of ["from", "to"]) if (!ids.has(r[end])) add("error", "broken-pointer", `/relationships/${i}/${end}`, `no app "${r[end]}" in this portfolio`);
    });
  }
  return done();
}

// These stay private unless they say public themselves, whatever they sit in.
// The fields without a visibility of their own, and paths inside the repository, can never be exported.
const PRIVATE_BY_DEFAULT = new Set(["strategy", "costs", "metrics", "readiness", "agents", "environments", "variables", "settings", "webhooks", "switches"]);
const NEVER_PUBLIC = new Set(["extensions", "limits", "rules", "openQuestions", "instructions", "configFile"]);

function keepPublic(node, inherited, key) {
  if (Array.isArray(node)) {
    const kept = node.map((item) => keepPublic(item, inherited, key)).filter((item) => item !== undefined);
    return kept.length || !node.length ? kept : undefined;
  }
  if (!isObject(node)) return node;
  const visibility = node.visibility ?? (PRIVATE_BY_DEFAULT.has(key) ? "private" : inherited);
  if (visibility !== "public") return undefined;
  const out = {};
  for (const [name, value] of Object.entries(node)) {
    const kept = NEVER_PUBLIC.has(name) ? undefined : keepPublic(value, visibility, name);
    if (kept !== undefined) out[name] = kept;
  }
  return out;
}

// Paths only work beside the original file, so a public copy keeps web addresses only.
function dropLocalPaths(doc) {
  for (const field of ["technical", "business"]) {
    if (doc[field]?.path === undefined) continue;
    delete doc[field].path;
    if (!doc[field].url) delete doc[field];
  }
  if (doc.documents) {
    for (const d of doc.documents) delete d.path;
    doc.documents = doc.documents.filter((d) => d.url);
    if (!doc.documents.length) delete doc.documents;
  }
}

// Drop pointers to things the export left out, and sources nothing uses any more.
function tidyPointers(doc, kind) {
  const targets = pointerTargets(doc, kind);
  const keys = new Set((doc.metrics ?? []).map((m) => m.key));
  const cited = new Set();
  const { apps, ...own } = doc;
  walk(own, (node) => {
    if (!isObject(node)) return;
    for (const [field, { ids }] of Object.entries(targets)) {
      const held = idsIn(node[field]);
      if (!held) continue;
      const left = held.filter((id) => ids.has(id));
      if (!left.length) delete node[field];
      else if (Array.isArray(node[field])) node[field] = left;
      if (field === "sources") left.forEach((id) => cited.add(id));
    }
    if (typeof node.metric === "string" && !keys.has(node.metric)) delete node.metric;
  });
  if (doc.sources) doc.sources = doc.sources.filter((s) => cited.has(s.id));
  if (!doc.sources?.length) delete doc.sources;
}

function publicDoc(doc, kind, inherited = "private") {
  const kept = keepPublic(doc, inherited);
  // A venture's stage is required, so an app that hides it can't be shown.
  if (!kept || (kind === "venture" && !kept.lifecycle)) return undefined;
  // These are required to name their service, so they go when the service does.
  const services = new Set((kept.services ?? []).map((s) => s.id));
  const shown = (list) => list?.filter((item) => services.has(item.service));
  for (const e of kept.environments ?? []) if (e.modes) e.modes = shown(e.modes);
  if (kept.webhooks) kept.webhooks = shown(kept.webhooks);
  if (kept.ai) kept.ai = shown(kept.ai);
  for (const use of kept.ai ?? []) if (use.fallbacks) use.fallbacks = shown(use.fallbacks);
  dropLocalPaths(kept);
  tidyPointers(kept, kind);
  return kept;
}

/** The public version of a checked file, or undefined when nothing in it is public. A portfolio comes back as one file. */
export function toPublic(doc, { dir = process.cwd() } = {}) {
  const kind = kindOf(doc);
  if (kind !== "portfolio") return publicDoc(structuredClone(doc), kind);
  const { apps, relationships, ...rest } = structuredClone(doc);
  const out = publicDoc(rest, "portfolio");
  if (!out) return undefined;
  out.apps = apps.flatMap((entry) => {
    if (!entry.file) return publicDoc(entry, "venture", "public") ?? [];
    if (entry.visibility === "private") return [];
    const { $schema, openventure, ...app } = publicDoc(readJson(resolve(dir, entry.file)), "venture") ?? {};
    return app.id ? app : [];
  });
  const ids = new Set(out.apps.map((app) => app.id));
  const links = (relationships ?? []).filter((r) => r.visibility !== "private" && ids.has(r.from) && ids.has(r.to));
  if (links.length) out.relationships = links;
  return out;
}
