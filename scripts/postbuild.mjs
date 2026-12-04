// Запускается в конце `npm run build` (явно в package.json, а не хуком postbuild:
// с ignore-scripts=true в .npmrc npm не запускает pre/post-скрипты).
import fs from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "out");

// 1. Заглушка пустого блога (см. app/blog/[slug]/page.tsx): Next 16 с output: 'export'
//    не позволяет generateStaticParams вернуть [], поэтому без статей собирается
//    /blog/__empty__/, которую в бакет заливать не нужно.
const placeholder = path.join(out, "blog", "__empty__");
if (fs.existsSync(placeholder)) {
  fs.rmSync(placeholder, { recursive: true, force: true });
  console.log("postbuild: удалена заглушка out/blog/__empty__/");
}

// 2. Только при сборке на Windows. Next 16.5 кладёт файлы предзагрузки сегментов под именами
//    вида `__next.blog.__PAGE__.txt`, но собирает имя через path.relative, и на Windows
//    обратный слэш превращается в папку: `__next.blog\__PAGE__.txt`. Браузер запрашивает
//    плоское имя и получает 404. В CI (Linux) этой проблемы нет; здесь — чиним локальную сборку,
//    чтобы `npm run preview` вёл себя как сайт в бакете.
function flattenSegmentDirs(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of fs.readdirSync(full, { recursive: true, withFileTypes: true })) {
        if (!file.isFile()) continue;
        const src = path.join(file.parentPath, file.name);
        const flat = `${entry.name}.${path.relative(full, src).split(path.sep).join(".")}`;
        fs.renameSync(src, path.join(dir, flat));
      }
      fs.rmSync(full, { recursive: true, force: true });
    } else {
      flattenSegmentDirs(full);
    }
  }
}
if (process.platform === "win32" && fs.existsSync(out)) {
  flattenSegmentDirs(out);
}
