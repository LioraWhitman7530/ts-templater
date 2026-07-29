import { render } from "./templater.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
test("render", () => {
  assert.equal(render("Hi {{name}}!", { name: "Sam" }), "Hi Sam!");
  assert.equal(render("{{missing}}x", {}), "x");
});
