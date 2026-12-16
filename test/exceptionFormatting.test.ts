import { beforeAll, describe, expect, test } from "vitest";
import { getJava } from "../testHelpers";
import { Java } from "../java";

// Formatting a Java exception can itself throw (a broken printStackTrace, or an
// exhausted heap). That used to hit assert(false) in checkJavaException and
// abort the process.
describe("Java exceptions that cannot be formatted", () => {
  let java!: Java;

  beforeAll(async () => {
    java = await getJava();
  });

  test("callStaticMethodSync throws a JS error", () => {
    expect(() => java.callStaticMethodSync("TestUnprintableException", "throwIt")).toThrow(/unprintable/);
  });

  test("callStaticMethod passes a JS error to the callback", async () => {
    const err = await new Promise<Error | undefined>((resolve) => {
      java.callStaticMethod("TestUnprintableException", "throwIt", (err: Error | undefined) => resolve(err));
    });
    expect(err?.message).toMatch(/unprintable/);
  });
});
