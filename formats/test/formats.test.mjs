import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { readJson, readSchema, toPublic, validate } from "../formats.mjs";

const dir = resolve(dirname(fileURLToPath(import.meta.url)), "../examples");
const venture = (extra = {}) => ({ openventure: "0.1", id: "demo", name: "Demo", lifecycle: { stage: "idea" }, ...extra });
const workflow = { id: "w", name: "W", acceptance: [{ id: "a", text: "It works." }] };
const blueprint = (extra = {}) => ({ openblueprint: "0.1", id: "demo", name: "Demo", workflows: [workflow], ...extra });
const portfolio = (apps, extra = {}) => ({ openventure: "0.1", id: "p", name: "P", apps, ...extra });
const inline = ({ openventure, ...app }) => app;
const rules = (doc, options) => validate(doc, options).findings.map((f) => f.rule);

// Writes files to a temporary folder and passes its path on.
function withFiles(files, run) {
  const folder = mkdtempSync(join(tmpdir(), "formats-"));
  try {
    for (const [name, doc] of Object.entries(files)) writeFileSync(join(folder, name), typeof doc === "string" ? doc : JSON.stringify(doc));
    return run(folder);
  } finally {
    rmSync(folder, { recursive: true });
  }
}

test("every example is valid, with no warnings", () => {
  const files = readdirSync(dir).filter((name) => name.endsWith(".json"));
  assert.ok(files.length > 1);
  for (const name of files) assert.deepEqual(validate(readJson(join(dir, name)), { dir }).findings, [], name);
});

test("parts both formats use are described the same way", () => {
  const ours = readSchema("openventure", "venture").$defs;
  const theirs = readSchema("openblueprint", "blueprint").$defs;
  for (const name of ["Id", "Visibility", "Provenance", "Source", "Document"]) assert.deepEqual(theirs[name], ours[name], name);
});

test("only a few fields are needed", () => {
  assert.deepEqual(rules(venture()), []);
  assert.equal(validate({ openventure: "0.1", id: "demo", name: "Demo" }).ok, false);
  assert.deepEqual(validate({ openblueprint: "0.1", id: "demo", name: "Demo" }).findings.map((f) => [f.level, f.rule]), [["warning", "no-workflow"]]);
});

test("a file for another version is named as such", () => {
  assert.deepEqual(rules(venture({ openventure: "0.9" })), ["version"]);
  assert.deepEqual(rules(blueprint({ openblueprint: "0.9" })), ["version"]);
});

test("things that are not files of either format are refused, not crashed on", () => {
  for (const doc of [null, 3, [], {}, portfolio([null, 3]), portfolio("x"), blueprint({ services: [null] })]) assert.equal(validate(doc).ok, false);
});

test("unknown fields are refused, extensions need an owner's name", () => {
  assert.deepEqual(rules(venture({ pricng: {} })), ["schema"]);
  assert.deepEqual(rules(blueprint({ servces: [] })), ["schema"]);
  assert.deepEqual(rules(venture({ extensions: { "com.example.mine": { anything: 1 } } })), []);
  assert.equal(validate(venture({ extensions: { mine: 1 } })).ok, false);
});

test("pointers must lead somewhere", () => {
  const plan = { id: "a", name: "A", state: "planned", prices: [], customers: ["nobody"] };
  assert.deepEqual(rules(venture({ pricing: { plans: [plan] } })), ["broken-pointer"]);
  assert.deepEqual(rules(venture({ brand: { provenance: { basis: "observed", sources: ["gone"] } } })), ["broken-pointer"]);
  assert.deepEqual(rules(blueprint({ workflows: [{ ...workflow, role: "nobody", screens: ["none"] }] })), ["broken-pointer", "broken-pointer"]);
  assert.deepEqual(rules(blueprint({ environments: [{ id: "e", kind: "production", hostedOn: "x", modes: [{ service: "y", mode: "live" }] }] })), ["broken-pointer", "broken-pointer"]);
  assert.deepEqual(rules(portfolio([inline(venture())], { relationships: [{ from: "demo", to: "b", kind: "supplies" }] })), ["broken-pointer"]);
});

test("ids and setting names are used once", () => {
  const customer = { id: "x", name: "X", priority: "primary" };
  assert.deepEqual(rules(venture({ customers: [customer, customer] })), ["duplicate-id"]);
  assert.deepEqual(rules(blueprint({ variables: [{ name: "A_KEY" }, { name: "A_KEY" }] })), ["duplicate-variable"]);
});

test("a pass or a fail needs evidence, a waiver needs a reason", () => {
  const ok = (extra) => validate(venture({ readiness: [{ id: "c", title: "C", area: "payments", ...extra }] })).ok;
  assert.equal(ok({ result: "pass" }), false);
  assert.equal(ok({ result: "pass", checked: "2027-01-01", evidence: [] }), false);
  assert.equal(ok({ result: "pass", checked: "2027-01-01", evidence: [{ note: "seen" }] }), true);
  assert.equal(ok({ result: "unknown" }), true);
  assert.equal(ok({ result: "waived" }), false);
});

test("settings are names only, and a missing one is reported", () => {
  assert.equal(validate(blueprint({ variables: [{ name: "A_KEY=abc" }] })).ok, false);
  assert.equal(validate(blueprint({ variables: [{ name: "A_KEY", value: "abc" }] })).ok, false);
  const environments = [{ id: "prod", kind: "production" }];
  const seen = { name: "A_KEY", neededIn: ["prod"], presentIn: [], checked: "2027-01-01" };
  assert.deepEqual(rules(blueprint({ environments, variables: [seen] })), ["variable-missing"]);
  assert.deepEqual(rules(blueprint({ environments, variables: [{ ...seen, presentIn: ["prod"] }] })), []);
  assert.equal(validate(blueprint({ environments, variables: [{ name: "A_KEY", presentIn: ["prod"] }] })).ok, false, "needs the day it was checked");
});

test("keys and passwords are refused anywhere, even in extensions", () => {
  // Built from parts so secret scanners do not flag this file.
  const fakes = [
    ["sk", "live", "abcdefgh12345678"].join("_"),
    ["whsec", "abcdefgh12345678"].join("_"),
    "ghp" + "_abcdefghijklmnop1234",
    "postgres://user:" + "hunter2@db.example.com/x",
    "aB3dE5gH7jK9mN1p" + "Q3sT5vW7yZ9bC1dF",
  ];
  for (const fake of fakes) {
    assert.deepEqual(rules(venture({ extensions: { "com.example": { note: `key ${fake}` } } })), ["looks-like-a-secret"], fake);
    assert.ok(rules(blueprint({ rules: [fake] })).includes("looks-like-a-secret"), fake);
  }
  for (const fine of ["STRIPE_SECRET_KEY", "85cc6d7f0a1b2c3d4e5f60718293a4b5c6d7e8f9", "0192f4c8-6b1e-7c3a-9d42-5e8f1a7b3c90"]) {
    assert.deepEqual(rules(venture({ description: fine })), [], fine);
  }
});

test("how each service is set up is described, and mix-ups are caught", () => {
  const environments = [{ id: "dev", kind: "development" }, { id: "prod", kind: "production" }];
  const withSettings = (...settings) => blueprint({ environments, services: [{ id: "s", name: "S", does: "sign-in", state: "in-use", settings: settings.map((s, i) => ({ id: `s${i}`, name: "Methods", value: true, ...s })) }] });
  for (const value of ["on", 3, false, ["a", "b"]]) assert.deepEqual(rules(withSettings({ value })), []);
  for (const value of [null, {}, [{}]]) assert.equal(validate(withSettings({ value })).ok, false);
  assert.deepEqual(rules(withSettings({ appliesIn: ["dev"] }, { appliesIn: ["prod"] })), []);
  assert.deepEqual(rules(withSettings({ appliesIn: ["dev"] }, { appliesIn: ["dev", "prod"] })), ["setting-conflict"]);
  assert.deepEqual(rules(withSettings({}, { appliesIn: ["prod"] })), ["setting-conflict"]);
  assert.deepEqual(rules(withSettings({ appliesIn: ["gone"] })), ["broken-pointer"]);
  assert.deepEqual(rules(withSettings({ name: "Webhook secret", value: "short" })), ["looks-like-a-secret"]);
  assert.deepEqual(rules(withSettings({ name: "Access token lifetime", value: "1 hour" })), []);
});

test("a secret may not have a name that sends it to the browser", () => {
  assert.deepEqual(rules(blueprint({ variables: [{ name: "NEXT_PUBLIC_A_KEY", secret: true }] })), ["secret-in-browser"]);
  assert.deepEqual(rules(blueprint({ variables: [{ name: "NEXT_PUBLIC_A_KEY", secret: false }, { name: "A_KEY", secret: true }] })), []);
});

test("webhooks need a known signing secret and must be where they are needed", () => {
  const hook = { id: "h", service: "s", path: "/hook", signedWith: "S_SECRET", neededIn: ["prod"] };
  const withHook = (extra) => blueprint({ services: [{ id: "s", name: "S", does: "payments", state: "in-use" }], environments: [{ id: "prod", kind: "production" }], variables: [{ name: "S_SECRET", secret: true }], webhooks: [{ ...hook, ...extra }] });
  assert.deepEqual(rules(withHook()), []);
  assert.deepEqual(rules(withHook({ signedWith: "GONE" })), ["broken-pointer"]);
  assert.deepEqual(rules(withHook({ signedWith: undefined })), ["webhook-unsigned"]);
  assert.deepEqual(rules(withHook({ presentIn: [], checked: "2027-01-01" })), ["webhook-missing"]);
});

test("pointers in the setup parts must lead somewhere", () => {
  const bad = [
    { ai: [{ id: "a", does: "x", service: "no", model: "m" }] },
    { ai: [{ id: "a", does: "x", service: "s", model: "m", through: "no" }] },
    { ai: [{ id: "a", does: "x", service: "s", model: "m", workflows: ["no"] }] },
    { ai: [{ id: "a", does: "x", service: "s", model: "m", fallbacks: [{ service: "no", model: "m" }] }] },
    { domains: [{ id: "d", name: "example.com", redirectsTo: "no" }] },
    { domains: [{ id: "d", name: "example.com", environment: "no" }] },
    { codingTools: [{ id: "c", name: "C", kind: "cli", connectedTo: ["no"] }] },
    { switches: [{ id: "w", controls: "x", onIn: ["no"] }] },
    { services: [{ id: "s", name: "S", does: "ai-model", state: "in-use", receives: ["no"] }] },
  ];
  const services = [{ id: "s", name: "S", does: "ai-model", state: "in-use" }];
  for (const part of bad) assert.deepEqual(rules(blueprint({ services, ...part })), ["broken-pointer"], JSON.stringify(part));
});

const selling = { business: { models: ["subscription"], takesMoney: "yes" } };
const paidPlan = { pricing: { plans: [{ id: "pro", name: "Pro", state: "on-sale", prices: [{ money: { amount: 8, currency: "USD" }, interval: "month" }] }] } };

test("warns when an app says it takes money but sells nothing", () => {
  assert.deepEqual(rules(venture(selling)), ["nothing-to-buy"]);
  assert.deepEqual(rules(venture({ business: { models: ["advertising"], takesMoney: "yes" } })), []);
});

test("the two files are checked against each other", () => {
  const shop = venture({ ...selling, ...paidPlan, technical: { path: "b.json" } });
  const stripe = { id: "stripe", name: "Stripe", does: "payments", state: "in-use" };
  const live = (mode) => [{ id: "prod", kind: "production", modes: [{ service: "stripe", mode }] }];
  const against = (doc) => withFiles({ "b.json": doc }, (folder) => rules(shop, { dir: folder }));
  assert.deepEqual(against(blueprint({ services: [stripe], environments: live("live") })), []);
  assert.deepEqual(against(blueprint()), ["no-payment-service"]);
  assert.deepEqual(against(blueprint({ services: [stripe], environments: live("test") })), ["payments-in-test"]);
  assert.deepEqual(against(blueprint({ id: "other", services: [stripe] })), ["different-app"]);
  assert.deepEqual(against(venture()), ["wrong-file"]);
  assert.deepEqual(against("{ nope"), ["unreadable-file"]);
  assert.deepEqual(rules(shop, { dir: "/nowhere" }), ["missing-file"]);
  // Found from a portfolio too, whether the app is in its own file or written in place.
  withFiles({ "b.json": blueprint(), "v.json": shop }, (folder) => {
    assert.deepEqual(rules(portfolio([{ file: "v.json" }]), { dir: folder }), ["no-payment-service"]);
    assert.deepEqual(rules(portfolio([inline(shop)]), { dir: folder }), ["no-payment-service"]);
  });
  withFiles({ "v.json": venture({ id: "other" }) }, (folder) => {
    assert.deepEqual(rules(blueprint({ business: { path: "v.json" } }), { dir: folder }), ["different-app"]);
    assert.deepEqual(rules(blueprint({ business: { path: "gone.json" } }), { dir: folder }), ["missing-file"]);
  });
});

test("a portfolio reports missing app files and repeated apps", () => {
  assert.deepEqual(rules(portfolio([{ file: "nope.json" }]), { dir }), ["missing-file"]);
  assert.deepEqual(rules(portfolio([{ file: "pixola.venture.json" }, { file: "pixola.venture.json" }]), { dir }), ["duplicate-app"]);
});

test("a public venture leaves out everything private and stays valid", () => {
  const metric = { key: "mrr", value: 1, unit: "USD", ends: "2027-01-01" };
  const full = venture({
    visibility: "public",
    business: { models: ["subscription"], summary: "shown", costs: [{ id: "host", name: "hidden cost" }] },
    customers: [{ id: "seen", name: "Seen", priority: "primary" }, { id: "hid", name: "hidden customer", priority: "secondary", visibility: "private" }],
    pricing: { plans: [{ id: "a", name: "A", state: "planned", prices: [], customers: ["seen", "hid"] }] },
    strategy: { vision: "hidden vision" },
    metrics: [metric, { ...metric, key: "users_total", visibility: "public" }],
    readiness: [{ id: "c", title: "hidden check", area: "payments", result: "unknown" }],
    agents: [{ id: "a", job: "hidden job" }],
    limits: ["hidden limit"],
    documents: [{ title: "hidden file", path: "hidden.md" }, { title: "shown", url: "https://example.com/" }],
    technical: { path: "hidden.json" },
    sources: [{ id: "s", title: "hidden unused source" }],
    extensions: { "com.example": "hidden note" },
  });
  const shared = toPublic(full);
  assert.doesNotMatch(JSON.stringify(shared), /hidden|mrr/);
  assert.deepEqual(shared.metrics.map((m) => m.key), ["users_total"]);
  assert.deepEqual(shared.pricing.plans[0].customers, ["seen"]);
  assert.deepEqual(validate(shared).findings, []);
  assert.ok(full.strategy && full.customers.length === 2, "the original is untouched");
});

test("a public blueprint leaves out environments, settings and rules and stays valid", () => {
  const full = blueprint({
    visibility: "public",
    services: [{ id: "open", name: "Open", does: "hosting", state: "in-use" }, { id: "hid", name: "hidden service", does: "email", state: "in-use", visibility: "private" }],
    data: [{ id: "d", holds: ["things"], storedIn: "hid" }],
    environments: [{ id: "dev", kind: "development", url: "https://hidden.example.com" }, { id: "prod", kind: "production", visibility: "public", modes: [{ service: "hid", mode: "live" }, { service: "open", mode: "live" }] }],
    variables: [{ name: "HIDDEN_hidden" }, { name: "SHOWN", visibility: "public", neededIn: ["dev", "prod"] }],
    rules: ["hidden rule"],
    openQuestions: ["hidden question"],
    business: { path: "hidden.json" },
  });
  const shared = toPublic(full);
  assert.doesNotMatch(JSON.stringify(shared), /hidden|"hid"/);
  assert.deepEqual(shared.variables, [{ name: "SHOWN", visibility: "public", neededIn: ["prod"] }]);
  assert.deepEqual(shared.environments[0].modes, [{ service: "open", mode: "live" }]);
  assert.deepEqual(validate(shared).findings, []);
});

test("a public blueprint leaves out how things are set up and stays valid", () => {
  const full = blueprint({
    visibility: "public",
    codingTools: [{ id: "c", name: "C", kind: "cli", instructions: ["hidden.md"] }],
    services: [
      { id: "open", name: "Open", does: "ai-model", state: "in-use", configFile: "hidden.json", settings: [{ id: "a", name: "hidden setting", value: true }, { id: "b", name: "Shown", value: true, visibility: "public" }] },
      { id: "hid", name: "hidden service", does: "ai-model", state: "in-use", visibility: "private" },
    ],
    ai: [
      { id: "one", does: "Shown", service: "open", model: "m", through: "hid", instructions: ["hidden.md"], fallbacks: [{ service: "hid", model: "hidden model" }, { service: "open", model: "n" }] },
      { id: "two", does: "hidden use", service: "hid", model: "m" },
    ],
    webhooks: [{ id: "h", service: "open", path: "/hidden" }, { id: "i", service: "hid", path: "/hidden", visibility: "public" }],
    switches: [{ id: "w", controls: "hidden feature" }],
  });
  const shared = toPublic(full);
  assert.doesNotMatch(JSON.stringify(shared), /hidden|"hid"/);
  assert.deepEqual(shared.services[0].settings.map((s) => s.id), ["b"]);
  assert.deepEqual(shared.ai, [{ id: "one", does: "Shown", service: "open", model: "m", fallbacks: [{ service: "open", model: "n" }] }]);
  assert.deepEqual(validate(shared).findings, []);
});

test("nothing is public until the owner says so", () => {
  assert.equal(toPublic(venture()), undefined);
  assert.equal(toPublic(blueprint()), undefined);
  assert.equal(toPublic(portfolio([inline(venture())])), undefined);
  withFiles({ "v.json": venture() }, (folder) => {
    assert.deepEqual(toPublic(portfolio([{ file: "v.json" }], { visibility: "public" }), { dir: folder }).apps, []);
  });
});

test("the sample files export and stay valid", () => {
  const all = readJson(join(dir, "portfolio.json"));
  const shared = toPublic(all, { dir });
  assert.equal(shared.apps.length, all.apps.length);
  assert.deepEqual(validate(shared).findings, []);
  assert.deepEqual(validate(toPublic(readJson(join(dir, "pixola.blueprint.json")))).findings, []);
});
