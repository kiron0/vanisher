import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import vm from "node:vm";

type Core = typeof import("../src/index");
type Entry = "." | "./react" | "./next";

interface Manifest {
  version: string;
  unpkg: string;
  exports: Record<Entry, { import: { default: string } }>;
}

const consumer = path.resolve(process.argv[2] ?? ".");
const requireFrom = createRequire(
  pathToFileURL(path.join(consumer, "package.json")),
);
const packageRoot = path.dirname(requireFrom.resolve("vanisher/package.json"));
const manifest: Manifest = requireFrom("vanisher/package.json");

const readPackageFile = (file: string): Promise<string> =>
  readFile(path.join(packageRoot, file), "utf8");
const getImportPath = (entry: Entry): string =>
  manifest.exports[entry].import.default;

assert.match(await readPackageFile("LICENSE"), /MIT License/);
assert.ok(
  (await readPackageFile("CHANGELOG.md")).includes(`## [${manifest.version}]`),
);

const commonJsCore: Core = requireFrom("vanisher");
const moduleCore: Core = await import(
  pathToFileURL(path.join(packageRoot, getImportPath("."))).href
);

for (const core of [commonJsCore, moduleCore]) {
  const instance = core.createVanisher({ deadline: "2099-01-01T00:00:00Z" });
  assert.equal(instance.getStatus().isActive, true);
  instance.destroy();
}
assert.equal("Vanisher" in globalThis, false);

const React: typeof import("react") = requireFrom("react");
const { renderToString }: { renderToString: (element: unknown) => string } =
  requireFrom("react-dom/server");

const wrappers = [
  ["./react", "VanisherReactWrapper"],
  ["./next", "VanisherNextWrapper"],
] as const;

for (const [entry, name] of wrappers) {
  const Wrapper = requireFrom(path.posix.join("vanisher", entry))[name];
  const render = (deadline: string): string =>
    renderToString(React.createElement(Wrapper, { deadline }, "content"));

  assert.match(render("2099-01-01T00:00:00Z"), />content<\/div>/);
  assert.match(render("2000-01-01T00:00:00Z"), /opacity:0/);

  const source = await readPackageFile(getImportPath(entry));
  assert.ok(source.startsWith('"use client"'));
  assert.ok(source.includes('"react/jsx-runtime"'));
}

const browserWindow: Record<string, unknown> = {};
const listeners = new Set<string>();
const browserDocument = {
  currentScript: {
    getAttribute: (name: string) =>
      name === "data-deadline" ? "2099-01-01T00:00:00Z" : null,
  },
  readyState: "loading",
  addEventListener: (type: string) => listeners.add(type),
};
vm.runInNewContext(await readPackageFile(manifest.unpkg), {
  window: browserWindow,
  document: browserDocument,
  console,
});
assert.equal(typeof browserWindow["Vanisher"], "function");
assert.ok(listeners.has("DOMContentLoaded"));

console.log(`vanisher ${manifest.version} works with React ${React.version}`);
