import { describe, expect, test } from "vitest";
import findRoot from "find-root";
import { spawnSync } from "node:child_process";

const root = findRoot(__dirname);

// Each case runs in a child Node.js process, because what's being tested is
// whether that process exits on its own once its work is done (#505).
function runChild(body: string): {
  status: number | null;
  signal: NodeJS.Signals | null;
  stdout: string;
  stderr: string;
} {
  const script = `
    const java = require(${JSON.stringify(root)});
    java.classpath.push(${JSON.stringify(root + "/test")});
    ${body}
  `;
  const result = spawnSync(process.execPath, ["-e", script], { cwd: root, timeout: 60000, encoding: "utf8" });
  return { status: result.status, signal: result.signal, stdout: result.stdout, stderr: result.stderr };
}

describe("Process exit", () => {
  test("exits on its own after using Java", { timeout: 90000 }, () => {
    const result = runChild(`
      java.callStaticMethodSync("java.lang.System", "currentTimeMillis");
      console.log("done");
    `);
    expect(result.signal, result.stderr).toBeNull();
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("done");
  });

  test("runs a proxy call from a Java thread, then exits", { timeout: 90000 }, () => {
    const result = runChild(`
      const proxy = java.newProxy("RunInterface$Interface0Arg", { run: () => console.log("proxy called") });
      java.callStaticMethod("ProxyFromThread", "run", proxy, (err, res) => {
        if (err) throw err;
        console.log("result " + res);
      });
    `);
    expect(result.signal, result.stderr).toBeNull();
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("proxy called");
    expect(result.stdout).toContain("result ok");
  });

  test("after stop(), a proxy call from a Java thread throws instead of hanging", { timeout: 90000 }, () => {
    const result = runChild(`
      const proxy = java.newProxy("RunInterface$Interface0Arg", { run: () => console.log("proxy called") });
      java.stop();
      java.stop();
      console.log("result " + java.callStaticMethodSync("ProxyFromThread", "run", proxy));
    `);
    expect(result.signal, result.stderr).toBeNull();
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).not.toContain("proxy called");
    expect(result.stdout).toContain("result java.lang.IllegalStateException: node-java has been stopped");
  });
});
