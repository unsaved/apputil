"use strict";

const { dedent } = require("../apputil-es5.cjs");
const assert = require("node:assert/strict");

describe("es5 apputils 'dedent' tagged template", () => {
    it("removes common indentation", () => {
        assert.strictEqual(dedent`
            hello
            world
        `, "hello\nworld");
    });
    it("preserves relative indentation", () => {
        assert.strictEqual(dedent`
            outer
                inner
        `, "outer\n    inner");
    });
    it("interpolated values", () => {
        const name = "Alice";
        assert.strictEqual(dedent`
            hello ${name}
            goodbye ${name}
        `, "hello Alice\ngoodbye Alice");
    });
    it("blank lines within content preserved", () => {
        assert.strictEqual(dedent`
            first

            third
        `, "first\n\nthird");
    });
    it("normalizes tabs to 4 spaces", () => {
        assert.strictEqual(dedent`
\t\thello
\t\tworld
        `, "hello\nworld");
    });
});
