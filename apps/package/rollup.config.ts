import commonjs from "@rollup/plugin-commonjs";
import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";
import type { OutputOptions, RollupOptions } from "rollup";
import dts from "rollup-plugin-dts";

const CLIENT_DIRECTIVE = '"use client";';

const createPlugins = () => [
  resolve(),
  commonjs({ include: /node_modules/ }),
  typescript({
    tsconfig: "./tsconfig.json",
    outputToFilesystem: true,
    compilerOptions: {
      declaration: false,
      declarationMap: false,
      tsBuildInfoFile: "./.tsbuildinfo",
      verbatimModuleSyntax: false,
    },
  }),
  terser({
    compress: { directives: false, passes: 2 },
    format: { comments: false },
  }),
];

const createModuleOutputs = (
  name: string,
  banner?: string,
): OutputOptions[] => [
  {
    file: `dist/${name}.cjs`,
    format: "cjs",
    compact: true,
    exports: "named",
    banner,
  },
  { file: `dist/${name}.esm.js`, format: "esm", compact: true, banner },
];

const createTypes = (name: string, input: string): RollupOptions => ({
  input,
  output: [
    { file: `dist/${name}.d.ts`, format: "esm" },
    { file: `dist/${name}.d.cts`, format: "cjs" },
  ],
  external: ["react"],
  plugins: [dts()],
});

const createWrapper = (name: string): RollupOptions => ({
  input: `src/${name}.tsx`,
  output: createModuleOutputs(name, CLIENT_DIRECTIVE),
  plugins: createPlugins(),
  external: ["react", "react-dom", "react/jsx-runtime"],
});

const config: RollupOptions[] = [
  // Main bundle (UMD for browser + CJS + ESM)
  {
    input: "src/index.ts",
    output: createModuleOutputs("index"),
    plugins: createPlugins(),
  },
  {
    input: "src/browser.ts",
    output: {
      file: "dist/index.js",
      format: "umd",
      name: "FadeAwayModule",
      extend: true,
      compact: true,
    },
    plugins: createPlugins(),
  },
  // React component bundle
  createWrapper("react"),
  // Next.js React component bundle
  createWrapper("next"),
  // Type definitions
  createTypes("index", "src/index.ts"),
  createTypes("react", "src/react.tsx"),
  createTypes("next", "src/next.tsx"),
];

export default config;
