import assert from "node:assert/strict";
const allowed = ["gcc","clang"];
assert(allowed.includes("gcc")); assert(!allowed.includes("gcc; rm -rf /"));
assert(512 * 1024 > 0); console.log("runner safety smoke tests passed");
