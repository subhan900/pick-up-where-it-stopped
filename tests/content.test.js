// Checks that the page, the test results and the list of reports agree.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync, readFileSync } = require("node:fs");
const { join } = require("node:path");

const root = join(__dirname, "..");
const read = (file) => readFileSync(join(root, file), "utf8");
const readRows = (file) => read(file).trim().split("\n").slice(1).map((row) => row.split(","));

const page = read("index.html");
const spec = read("SPEC.md");
const runs = readRows("phone-test/results.csv").map(([run, , action, result, evidence]) => ({ run, action, result, evidence }));
const reports = readRows("app-reports.csv");

test("the page and the test notes count the runs correctly", () => {
  const notes = read("phone-test/README.md");
  const groups = [
    ["stayed in the app", "Stayed in the app"],
    ["home screen for 60 seconds", "Home screen for 60 seconds"],
    ["screen off for 60 seconds", "Screen off for 60 seconds"],
    ["internet off for 30 seconds", "Internet off for 30 seconds, app open"],
  ];
  for (const [action, label] of groups) {
    const group = runs.filter((run) => run.action === action);
    const complete = group.filter((run) => run.result === "complete").length;
    assert.ok(page.includes(`${complete} of ${group.length} finished`), action);
    assert.ok(notes.includes(`| ${label} | ${group.length} | ${complete} |`), action);
  }
  assert.ok(page.includes(`${runs.length} runs`));
});

test("every run that names a screenshot has one", () => {
  for (const { run, evidence } of runs) {
    const file = `phone-test/screenshots/run-${run.padStart(2, "0")}.png`;
    assert.equal(existsSync(join(root, file)), evidence === "screenshot", file);
  }
});

test("every issue on the page and in the spec has a decision in the list", () => {
  const listed = new Set(reports.map(([issue]) => issue));
  for (const [, issue] of `${page}${spec}`.matchAll(/issues\/(\d+)/g)) assert.ok(listed.has(issue), issue);
});

test("the page states the right number of reports", () => {
  assert.ok(page.includes(`Each of the ${reports.length} app reports`));
});

test("every local file that the page links to exists", () => {
  const inRepository = /^https:\/\/github\.com\/subhan900\/pick-up-where-it-stopped\/(?:blob|tree)\/main\//;
  for (const [, link] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^https?:/.test(link) && !inRepository.test(link)) continue;
    assert.ok(existsSync(join(root, link.replace(inRepository, "").replace(/\?.*/, ""))), link);
  }
});
