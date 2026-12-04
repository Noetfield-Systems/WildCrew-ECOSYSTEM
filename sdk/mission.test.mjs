import test from "node:test";import assert from "node:assert/strict";import {mission} from "./mission.mjs";
const t={id:"review",agent:"reviewer",instruction:"Review evidence"};
test("portable task contract",()=>assert.deepEqual(mission("goal",[t],2),{objective:"goal",concurrency:2,tasks:[t]}));
test("duplicates denied",()=>assert.throws(()=>mission("goal",[t,t])));
test("invalid concurrency",()=>assert.throws(()=>mission("goal",[t],9)));
test("unknown fields not forwarded",()=>assert.deepEqual(mission("goal",[{...t,token:"never forward"}]).tasks,[t]));
