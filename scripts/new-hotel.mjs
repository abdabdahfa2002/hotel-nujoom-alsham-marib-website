/**
 * نسخ قالب موقع الفندق إلى مشروع فندق جديد مستقل.
 *
 * الاستخدام (من داخل مجلد القالب):
 *   node scripts/new-hotel.mjs <اسم-مجلد-الفندق> [الوجهة]
 *
 * مثال:
 *   node scripts/new-hotel.mjs sanaa-hotel
 *   node scripts/new-hotel.mjs ../sanaa-hotel
 *
 * - إذا لم تُعطَ وجهة، يُنشأ المجلد بجانب القالب: ../<اسم-الفندق>
 * - يُستثنى: node_modules, dist, .git, pnpm-lock.yaml (يُولّد من جديد عند install)
 * - بعد النسخ: ادخل المجلد الجديد، عدّل src/data/hotel.ts و index.html والصور، ثم pnpm install && pnpm run dev
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const templateDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv[2];

if (!arg) {
  console.error('الاستخدام: node scripts/new-hotel.mjs <اسم-مجلد-الفندق-أو-مساره>');
  process.exit(1);
}

// «../sanaa-hotel» تُحل نسبة إلى مجلد القالب، والاسم وحده يُنشأ مجلداً شقيقاً للقالب.
const destFinal = arg.includes('/') || arg.includes(path.sep)
  ? path.resolve(templateDir, arg)
  : path.resolve(templateDir, '..', arg);

if (fs.existsSync(destFinal)) {
  console.error(`الوجهة موجودة مسبقاً: ${destFinal}`);
  process.exit(1);
}

const excluded = new Set(['node_modules', 'dist', '.git', 'pnpm-lock.yaml']);

fs.cpSync(templateDir, destFinal, {
  recursive: true,
  filter: (src) => !excluded.has(path.basename(src)),
});

console.log(`تم إنشاء مشروع الفندق الجديد في:\n  ${destFinal}\n`);
console.log('الخطوات التالية:');
console.log(`  cd ${path.relative(process.cwd(), destFinal) || destFinal}`);
console.log('  pnpm install');
console.log('  # عدّل src/data/hotel.ts و index.html و public/images');
console.log('  pnpm run dev');
