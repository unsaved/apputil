import { trimAndJoin } from "../apputil-es6.mjs";
import { strict as assert } from 'assert';

describe("es6 apputils 'trimAndJoin' tagged template", () => {
    it("joins multiline into single line", () => {
        assert.strictEqual(trimAndJoin`
            hello
            world
        `, "hello world");
    });
    it("trims per-line leading and trailing whitespace", () => {
        assert.strictEqual(trimAndJoin`
              lots of indent
            here too
        `, "lots of indent here too");
    });
    it("interpolated values", () => {
        const a = "foo";
        const b = "bar";
        assert.strictEqual(trimAndJoin`
            ${a}
            ${b}
        `, "foo bar");
    });
    it("drops blank lines", () => {
        assert.strictEqual(trimAndJoin`
            first

            third
        `, "first third");
    });
    it("normalizes tabs to spaces before trimming", () => {
        assert.strictEqual(trimAndJoin`
\t\thello
\t\tworld
        `, "hello world");
    });
});
