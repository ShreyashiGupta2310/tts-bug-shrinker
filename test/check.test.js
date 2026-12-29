import test from "node:test";
import assert from "node:assert/strict";
import { check } from "../src/check.js";

const must = [{ word: "500", accept: ["500"] }];
test("passes the right amount", () => assert.deepEqual(check("send 500", "send 500.", must), []));
test("catches 5000", () => assert.deepEqual(check("send 500", "send 5,000", must), ["500"]));