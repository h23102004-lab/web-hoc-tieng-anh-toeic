// QC assets chạy nền trên GitHub: mọi file client/src/assets được mã nguồn
// tham chiếu phải tồn tại và không rỗng; đếm file/dung lượng theo nhóm.
// Chạy: bun scripts/qc-assets.ts
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "client", "src");
const assetsDir = join(srcDir, "assets");

const referenced = new Set<string>();
for (const name of readdirSync(srcDir)) {
  if (!/\.(ts|tsx)$/.test(name)) continue;
  const text = readFileSync(join(srcDir, name), "utf8");
  for (const match of text.matchAll(/assets\/([A-Za-z0-9._-]+)/g)) {
    if (match[1]) referenced.add(match[1]);
  }
}

const onDisk = new Set(readdirSync(assetsDir));
const missing = [...referenced].filter((name) => !onDisk.has(name));
const empty = [...referenced].filter(
  (name) => onDisk.has(name) && statSync(join(assetsDir, name)).size === 0,
);
const unreferenced = [...onDisk].filter((name) => !referenced.has(name));

let totalBytes = 0;
for (const name of referenced) {
  const path = join(assetsDir, name);
  if (existsSync(path)) totalBytes += statSync(path).size;
}

const countPrefix = (prefix: string) =>
  [...referenced].filter((name) => name.startsWith(prefix)).length;

let failed = false;
const check = (name: string, ok: boolean, detail: string) => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: ${detail}`);
  if (!ok) failed = true;
};

check(
  "assets-referenced",
  missing.length === 0,
  `${referenced.size} file được tham chiếu, thiếu ${missing.length}${missing.length ? ` (${missing.slice(0, 10).join(", ")})` : ""}`,
);
check("assets-nonempty", empty.length === 0, `${empty.length} file rỗng`);
check("assets-vocab-voice", countPrefix("vv") >= 1128, `${countPrefix("vv")} file voice từ vựng vv*`);
check("assets-dictation-voice", countPrefix("dw") >= 1040, `${countPrefix("dw")} file voice Dictation dw*`);
check("assets-photos", countPrefix("photo-") >= 50, `${countPrefix("photo-")} ảnh người thật photo-*`);
console.log(
  `Tổng assets dùng thật: ${referenced.size} file, ${(totalBytes / 1048576).toFixed(1)} MB; ` +
    `file trên đĩa không còn tham chiếu: ${unreferenced.length}` +
    (unreferenced.length ? ` (${unreferenced.slice(0, 10).join(", ")})` : ""),
);

if (failed) process.exit(1);
console.log("QC assets đạt.");
