#!/usr/bin/env node
import { dirname } from "node:path";
import { readJson, toPublic, validate } from "./formats.mjs";

const [command, ...files] = process.argv.slice(2);
if (!["validate", "public"].includes(command) || !files.length || (command === "public" && files.length > 1)) {
  console.error("Usage:\n  node cli.mjs validate <file.json> [more files]   check files\n  node cli.mjs public <file.json>                  print the version that is safe to publish");
  process.exit(2);
}

let failed = false;
for (const file of files) {
  let doc, report;
  const dir = dirname(file);
  try {
    doc = readJson(file);
    report = validate(doc, { dir });
  } catch (error) {
    console.error(`${file}: ${error.message}`);
    failed = true;
    continue;
  }
  for (const f of report.findings) console.error(`${file}  ${f.level}  ${f.path}  ${f.message}  [${f.rule}]`);
  failed ||= !report.ok;
  if (command === "validate") console.log(`${file}: ${report.ok ? "ok" : "not valid"}`);
  else if (report.ok) {
    const shared = toPublic(doc, { dir });
    if (shared) console.log(JSON.stringify(shared, null, 2));
    else {
      console.error(`${file}: nothing in it is marked public`);
      failed = true;
    }
  }
}
process.exit(failed ? 1 : 0);
