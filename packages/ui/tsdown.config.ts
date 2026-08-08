import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  target: "es2022",
  // The package is ESM-only, so plain .js / .d.ts extensions are unambiguous.
  outExtensions: () => ({ js: ".js", dts: ".d.ts" }),
  deps: {
    neverBundle: ["react", "react-dom", "react/jsx-runtime"],
  },
  // Ship the Tailwind theme alongside the components.
  copy: ["src/styles.css"],
});
