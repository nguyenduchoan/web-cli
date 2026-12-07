import esbuild from "esbuild";
import { fileURLToPath } from "node:url";

await esbuild.build({
  entryPoints: [fileURLToPath(new URL("../src/agent-work/main.tsx", import.meta.url))],
  outfile: fileURLToPath(new URL("../dist/agent-work/app.js", import.meta.url)),
  bundle: true,
  jsx: "automatic",
  minify: true,
  legalComments: "eof",
  format: "esm",
  target: ["chrome109", "safari16.4", "firefox115"],
  define: { "process.env.NODE_ENV": '"production"' },
});
