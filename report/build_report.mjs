import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const USER_SHOTS_DIR = path.join(ROOT, "screenshots");
const AUTO_SHOTS_DIR = path.join(__dirname, "auto-shots");
const PROJECT_DIR = path.join(ROOT, "lab-inventory");
const OUTPUT_HTML = path.join(__dirname, "report.html");
const OUTPUT_PDF = path.join(ROOT, "Отчет_Соловьев_Риад_02-24.pdf");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function findScreenshot(baseName) {
  const extensions = [".png", ".jpg", ".jpeg", ".webp"];
  for (const dir of [USER_SHOTS_DIR, AUTO_SHOTS_DIR]) {
    for (const ext of extensions) {
      const full = path.join(dir, baseName + ext);
      if (fs.existsSync(full)) {
        const mime =
          ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
        const b64 = fs.readFileSync(full).toString("base64");
        return {
          file: full,
          isUser: dir === USER_SHOTS_DIR,
          dataUrl: `data:${mime};base64,${b64}`,
        };
      }
    }
  }
  return null;
}

function renderShot(title, fileBase, missingText, imgClass = "") {
  const found = findScreenshot(fileBase);
  if (found) {
    return `
      <div class="item">
        <p class="caption">${escapeHtml(title)}</p>
        <img class="shot ${imgClass}" src="${found.dataUrl}" alt="${escapeHtml(title)}" />
      </div>
    `;
  }
  return `
    <div class="item">
      <p class="caption">${escapeHtml(title)}</p>
      <p class="missing">${escapeHtml(missingText)}</p>
    </div>
  `;
}

const cardCode = fs.readFileSync(
  path.join(PROJECT_DIR, "src/components/EquipmentCard.tsx"),
  "utf8"
);
const catalogCode = fs.readFileSync(
  path.join(PROJECT_DIR, "src/components/EquipmentCatalog.tsx"),
  "utf8"
);

const projectTree = `lab-inventory/
  src/
    app/
      about/
        page.tsx
      equipment/
        [id]/
          page.tsx
      globals.css
      layout.tsx
      not-found.tsx
      page.tsx
    components/
      EquipmentCard.tsx
      EquipmentCatalog.tsx
    data/
      equipment.ts`;

const html = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <title>Отчёт — Соловьев Риад Хикметович, 02-24</title>
  <style>
    @page {
      size: A4;
      margin: 15mm;
    }
    body {
      margin: 0;
      font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
      font-size: 11pt;
      line-height: 1.4;
      color: #000;
      background: #fff;
    }
    h1 {
      font-size: 15pt;
      margin: 0 0 10px 0;
    }
    h2 {
      font-size: 13pt;
      margin: 18px 0 8px 0;
      border-bottom: 1px solid #000;
      padding-bottom: 2px;
      break-after: avoid;
      page-break-after: avoid;
    }
    p {
      margin: 0 0 4px 0;
    }
    .meta {
      margin-bottom: 14px;
    }
    .item {
      margin: 10px 0 14px 0;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .caption {
      font-weight: bold;
      margin-bottom: 5px;
    }
    img.shot {
      display: block;
      max-width: 100%;
      height: auto;
      border: 1px solid #999;
    }
    img.shot.mobile {
      max-height: 195mm;
      width: auto;
    }
    .missing {
      color: #333;
      padding: 10px;
      border: 1px solid #999;
      background: #fafafa;
      margin-bottom: 6px;
    }
    pre {
      margin: 6px 0 0 0;
      padding: 8px;
      border: 1px solid #ccc;
      background: #f5f5f5;
      color: #000;
      font-family: "Courier New", Menlo, Consolas, monospace;
      font-size: 7.5pt;
      line-height: 1.3;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .code-item {
      margin: 10px 0 14px 0;
    }
    a {
      color: #000;
    }
  </style>
</head>
<body>
  <h1>Отчёт по практической части экзамена</h1>
  <div class="meta">
    <p><strong>ФИО:</strong> Соловьев Риад Хикметович</p>
    <p><strong>Группа:</strong> 02-24</p>
    <p><strong>Поток:</strong> 14:00 (Вариант 2 — Инвентарь IT-лаборатории)</p>
    <p><strong>Балл за теоретический тест в Moodle:</strong> 4.75</p>
    <p><strong>GitHub:</strong> <a href="https://github.com/twqstty">https://github.com/twqstty</a></p>
  </div>

  <h2>Блок на «3»</h2>

  <div class="item">
    <p class="caption">1. Структура файлов проекта в VS Code</p>
    ${findScreenshot("01-vscode-tree")
      ? `<img class="shot" src="${findScreenshot("01-vscode-tree").dataUrl}" alt="Структура файлов проекта" />`
      : `<p class="missing">[Вставить скриншот структуры файлов из VS Code: screenshots/01-vscode-tree.png]</p><pre>${escapeHtml(projectTree)}</pre>`
    }
  </div>

  ${renderShot(
    "2. Главная страница / на широком экране (3 колонки)",
    "02-home-desktop",
    "[Вставить скриншот: screenshots/02-home-desktop.png]"
  )}

  ${renderShot(
    "3. Главная страница / на узком экране (1 колонка)",
    "03-home-mobile",
    "[Вставить скриншот: screenshots/03-home-mobile.png]",
    "mobile"
  )}

  ${renderShot(
    "4. Страница /about",
    "04-about",
    "[Вставить скриншот: screenshots/04-about.png]"
  )}

  <div class="code-item">
    <p class="caption">5. Код компонента карточки (src/components/EquipmentCard.tsx)</p>
    <pre>${escapeHtml(cardCode)}</pre>
  </div>

  <h2>Блок на «4»</h2>

  ${renderShot(
    "6. Главная страница с активным поиском, фильтром по категории и сортировкой",
    "05-filtered",
    "[Вставить скриншот: screenshots/05-filtered.png]"
  )}

  ${renderShot(
    "7. Состояние «Оборудование не найдено»",
    "06-not-found-search",
    "[Вставить скриншот: screenshots/06-not-found-search.png]"
  )}

  ${renderShot(
    "8. Детальная страница /equipment/2",
    "07-detail-2",
    "[Вставить скриншот: screenshots/07-detail-2.png]"
  )}

  ${renderShot(
    "9. Обработка несуществующего ID (/equipment/999)",
    "08-detail-999",
    "[Вставить скриншот: screenshots/08-detail-999.png]"
  )}

  <div class="code-item" style="break-before: page; page-break-before: always;">
    <p class="caption">10. Код клиентского компонента (src/components/EquipmentCatalog.tsx)</p>
    <pre>${escapeHtml(catalogCode)}</pre>
  </div>

  <h2>Блок на «5»</h2>

  ${renderShot(
    "11. Карточки с активными звёздочками и переключателем «Только отмеченные (N)»",
    "09-bookmarked",
    "[Вставить скриншот: screenshots/09-bookmarked.png]"
  )}

  ${renderShot(
    "12. DevTools → Application → Local Storage (после перезагрузки F5)",
    "10-devtools-localstorage",
    "[Вставить скриншот DevTools → Application → Local Storage (ключ lab-inventory-bookmarks): screenshots/10-devtools-localstorage.png]"
  )}
</body>
</html>
`;

fs.writeFileSync(OUTPUT_HTML, html, "utf8");

execFileSync(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${OUTPUT_PDF}`,
    `file://${OUTPUT_HTML}`,
  ],
  { stdio: "inherit" }
);

console.log(`Generated PDF: ${OUTPUT_PDF}`);
