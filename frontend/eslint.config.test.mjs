import assert from "node:assert/strict";
import test from "node:test";
import { ESLint } from "eslint";

const eslint = new ESLint();

async function lintSource(source, filePath = "eslint.config.mjs") {
  const [result] = await eslint.lintText(source, { filePath });
  assert.ok(result);
  assert.equal(result.fatalErrorCount, 0);
  return result.messages;
}

for (const source of [
  'console.log("debug");',
  'console["log"]("debug");',
  'console.debug("debug");',
  'console.info("debug");',
]) {
  test(`rejects debug output: ${source}`, async () => {
    const messages = await lintSource(source);
    assert.ok(messages.some((message) => message.ruleId === "no-console"));
  });
}

for (const source of [
  "const x = 1; export { x };",
  "const ab = 1; export { ab };",
  "export const values = [1].map((xy) => xy);",
  "const { id } = { id: 1 }; export { id };",
  "try { JSON.parse(''); } catch (ex) { throw ex; }",
  "try { JSON.parse(''); } catch ({ id }) { throw id; }",
  'import { cn } from "cn"; export { cn };',
  "export function go() { return true; }",
]) {
  test(`rejects short bindings: ${source}`, async () => {
    const messages = await lintSource(source);
    assert.ok(
      messages.some(
        (message) => message.ruleId === "project/minimum-binding-length",
      ),
    );
  });
}

test("rejects aliases and destructured console methods", async () => {
  for (const source of [
    'const { log } = console; log("debug");',
    'const logger = console; logger.log("debug");',
  ]) {
    const messages = await lintSource(source);
    assert.ok(
      messages.some((message) => message.ruleId === "no-restricted-syntax"),
    );
  }
});

test("accepts three-character bindings and unchanged external property names", async () => {
  const messages = await lintSource(`
    const { id: itemId } = { id: 1 };
    const sum = [itemId].reduce((total, value) => total + value, 0);
    export { sum };
    console.warn("Action required");
    console.error("Request failed");
  `);
  assert.deepEqual(messages, []);
});

test("accepts descriptive aliases for short named imports", async () => {
  const messages = await lintSource(
    'import { cn as mergeClassNames } from "cn"; export { mergeClassNames };',
  );
  assert.deepEqual(messages, []);
});

test("enforces binding lengths in TypeScript, including type parameters", async () => {
  const messages = await lintSource(
    "export function identity<T>(xy: T): T { return xy; }",
    "app/page.tsx",
  );
  const violations = messages.filter(
    (message) => message.ruleId === "project/minimum-binding-length",
  );
  assert.equal(violations.length, 2);
});

test("does not allow inline comments to bypass required rules", async () => {
  const messages = await lintSource(
    '/* eslint-disable no-console */ console.log("debug");',
  );
  assert.ok(messages.some((message) => message.ruleId === "no-console"));
});

for (const [source, ruleId] of [
  ["export const value: any = 1;", "@typescript-eslint/no-explicit-any"],
  [
    'export const value = JSON.parse("{}").value;',
    "@typescript-eslint/no-unsafe-member-access",
  ],
  [
    'Promise.resolve("unhandled");',
    "@typescript-eslint/no-floating-promises",
  ],
  [
    "export function parse(value: string | null) { return value!; }",
    "@typescript-eslint/no-non-null-assertion",
  ],
  [
    "export function parse(value: string, unused: string) { return value; }",
    "@typescript-eslint/no-unused-vars",
  ],
]) {
  test(`enforces type-aware strictness: ${ruleId}`, async () => {
    const messages = await lintSource(source, "app/page.tsx");
    assert.ok(messages.some((message) => message.ruleId === ruleId));
  });
}
