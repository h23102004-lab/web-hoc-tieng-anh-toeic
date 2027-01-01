// Build bản tĩnh cho GitHub Pages (web công khai đuôi github.io).
// Chạy: bun scripts/build-pages.ts
// Kết quả: dist-pages/ (index.html + assets đường dẫn tương đối, chạy được
// dưới /<tên-repo>/). Tiến độ lưu localStorage qua client/src/staticApi.ts.
// Google OAuth: đặt biến môi trường GOOGLE_CLIENT_ID khi build để điền vào
// meta google-client-id; Client ID không phải secret, không cần client secret
// cho luồng Google Identity Services phía trình duyệt.

import tailwind from "bun-plugin-tailwind";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

const outdir = "dist-pages";
await rm(outdir, { recursive: true, force: true });
await mkdir(outdir, { recursive: true });

const stubSdk = {
  name: "stub-hatch-space-sdk",
  setup(build: {
    onResolve: (
      options: { filter: RegExp },
      callback: () => { path: string; namespace: string },
    ) => void;
    onLoad: (
      options: { filter: RegExp; namespace: string },
      callback: () => { contents: string; loader: string },
    ) => void;
  }) {
    build.onResolve({ filter: /^@hatch\/space-sdk\/client$/ }, () => ({
      path: "sdk-client",
      namespace: "stub",
    }));
    build.onResolve({ filter: /^@hatch\/space-sdk\/fields$/ }, () => ({
      path: "sdk-fields",
      namespace: "stub",
    }));
    build.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
      contents: `
        import { QueryClient } from "@tanstack/react-query";
        export const spaceQueryClient = new QueryClient();
        export function SafeAreaTopScrim() { return null; }
        export function createActionClient() {
          return new Proxy({}, { get: () => async () => { throw new Error("Bản tĩnh không có server"); } });
        }
        const fieldsProxy = new Proxy({}, {
          get: (_t, prop) => (prop === Symbol.toPrimitive ? () => "" : fieldsProxy),
        });
        export function actionFields() { return fieldsProxy; }
      `,
      loader: "js",
    }));
  },
};

const result = await Bun.build({
  entrypoints: ["client/src/main.tsx"],
  outdir,
  target: "browser",
  minify: true,
  sourcemap: "none",
  publicPath: "./",
  naming: {
    entry: "assets/[name]-[hash].[ext]",
    chunk: "assets/[name]-[hash].[ext]",
    asset: "assets/[name]-[hash].[ext]",
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  plugins: [stubSdk, tailwind],
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

const js = result.outputs.find((o) => o.kind === "entry-point" && o.path.endsWith(".js"));
const css = result.outputs.find((o) => o.path.endsWith(".css"));
if (!js) {
  console.error("Không tìm thấy file JS đầu ra");
  process.exit(1);
}
const rel = (path: string) => `./${path.slice(path.indexOf("assets/"))}`;

let html = await readFile("client/index.html", "utf8");
html = html.replace(
  '<script src="./src/main.tsx" type="module"></script>',
  `${css ? `<link rel="stylesheet" href="${rel(css.path)}" />` : ""}\n    <script src="${rel(js.path)}" type="module"></script>`,
);
html = html.replace(
  '<meta name="google-client-id" content="" />',
  `<meta name="google-client-id" content="${(process.env.GOOGLE_CLIENT_ID ?? "").trim()}" />\n    <meta name="static-export" content="1" />`,
);
await writeFile(`${outdir}/index.html`, html);
// GitHub Pages: file rỗng này tắt Jekyll để giữ nguyên tên file assets.
await writeFile(`${outdir}/.nojekyll`, "");
console.log(`Đã build ${outdir}/index.html (${result.outputs.length} file đầu ra)`);
