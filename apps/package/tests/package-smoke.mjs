import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import vm from "node:vm";

const consumer = path.resolve(process.argv[2] ?? ".");
const require = createRequire(
  pathToFileURL(path.join(consumer, "package.json")),
);
const packageRoot = path.dirname(require.resolve("vanisher/package.json"));
const manifest = require("vanisher/package.json");
assert.match(
  await readFile(path.join(packageRoot, "LICENSE"), "utf8"),
  /MIT License/,
);

const importEntry = (entry) =>
  import(
    pathToFileURL(
      path.join(packageRoot, manifest.exports[entry].import.default),
    ).href
  );

for (const core of [require("vanisher"), await importEntry(".")]) {
  const instance = core.createVanisher({ deadline: "2099-01-01T00:00:00Z" });
  assert.equal(instance.getStatus().isActive, true);
  instance.destroy();
}
assert.equal(globalThis.Vanisher, undefined);

const changelog = await readFile(
  path.join(packageRoot, "CHANGELOG.md"),
  "utf8",
);
assert.ok(changelog.includes(`## [${manifest.version}]`));

const React = require("react");
const { renderToString } = require("react-dom/server");

for (const [entry, name] of [
  ["react", "VanisherReactWrapper"],
  ["next", "VanisherNextWrapper"],
]) {
  const Wrapper = require(`vanisher/${entry}`)[name];
  const render = (deadline) =>
    renderToString(React.createElement(Wrapper, { deadline }, "content"));

  assert.match(render("2099-01-01T00:00:00Z"), />content<\/div>/);
  assert.match(render("2000-01-01T00:00:00Z"), /opacity:0/);

  const source = await readFile(
    path.join(packageRoot, manifest.exports[`./${entry}`].import.default),
    "utf8",
  );
  assert.ok(source.startsWith('"use client"'));
  assert.ok(source.includes('"react/jsx-runtime"'));
}

const window = {};
const listeners = {};
const document = {
  currentScript: {
    getAttribute: (name) =>
      name === "data-deadline" ? "2099-01-01T00:00:00Z" : null,
  },
  readyState: "loading",
  addEventListener: (type) => (listeners[type] = true),
};
vm.runInNewContext(
  await readFile(path.join(packageRoot, manifest.unpkg), "utf8"),
  { window, document, console },
);
assert.equal(typeof window.Vanisher, "function");
assert.ok(listeners.DOMContentLoaded);

console.log(`vanisher ${manifest.version} works with React ${React.version}`);
