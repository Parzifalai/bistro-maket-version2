// Проверяет все тесты из этой папки и собирает tests.js для сайта.
//   node tests/build.mjs            проверить и собрать
//   node tests/build.mjs excel-1    то же и показать вопросы с верными ответами для сверки
// Если есть хоть одна ошибка, tests.js не меняется.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const FIELDS = ['название', 'описание', 'дата', 'вопросов', 'платонус', 'архив'];
const errors = [], warnings = [], tests = [], seen = new Map();
const norm = s => s.toLowerCase().replace(/\s+/g, ' ').trim();

for (const file of readdirSync(dir).filter(f => f.endsWith('.txt')).sort()) {
  const id = file.slice(0, -4), head = {}, qs = [];
  const err = (n, m) => errors.push(`${file}:${n}  ${m}`), warn = (n, m) => warnings.push(`${file}:${n}  ${m}`);
  if (!/^[a-z0-9-]+$/.test(id)) err(1, 'имя файла: только латинские буквы, цифры и дефис');
  let cur = null, last = null;
  readFileSync(join(dir, file), 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).forEach((raw, i) => {
    const s = raw.trim(), n = i + 1;
    if (raw.includes('\uFFFD')) err(n, 'испорченная кодировка');
    if (!s) { last = null; return; }
    const m = s.match(/^([?+!-])\s+(.+)$/);
    if (m && m[1] === '?') { cur = { n, q: m[2], o: [], right: [] }; last = 'q'; qs.push(cur); }
    else if (m && cur && m[1] === '!') { err(n, `ждёт решения человека: ${m[2]}`); last = null; }
    else if (m && cur) { if (m[1] === '+') cur.right.push(cur.o.length); cur.o.push(m[2]); last = 'o'; }
    else if (!cur) {
      const h = s.match(/^([^:]+):\s*(.*)$/), k = h && norm(h[1]);
      if (!h || !FIELDS.includes(k)) err(n, `непонятная строка в шапке: ${s}`);
      else if (k in head) err(n, `поле «${k}» указано дважды`);
      else head[k] = h[2];
    }
    else if (last === 'q') cur.q += '\n' + s;                       // вопрос в несколько строк
    else if (last === 'o') { warn(n, `строка без знака приклеена к варианту выше: ${s}`); cur.o[cur.o.length - 1] += '\n' + s; }
    else err(n, `строка без знака ? + - : ${s}`);
  });

  for (const k of ['название', 'дата', 'вопросов', 'платонус']) if (!head[k]) err(1, `в шапке нет поля «${k}»`);
  if (head['дата'] && (!/^\d{4}-\d\d-\d\d$/.test(head['дата']) || isNaN(Date.parse(head['дата'])))) err(1, 'дата нужна в виде 2026-12-25');
  const want = Number(head['вопросов']), plat = Number(head['платонус']);
  if (head['вопросов'] && want !== qs.length) err(1, `в источнике ${head['вопросов']} вопросов, а в файле ${qs.length}`);
  if (head['платонус'] && !(Number.isInteger(plat) && plat > 0 && plat <= qs.length)) err(1, `«платонус» должен быть от 1 до ${qs.length}`);

  for (const { n, q, o, right } of qs) {
    if (o.length < 2) err(n, 'меньше двух вариантов');
    if (right.length !== 1) err(n, right.length ? `верных ответов ${right.length}, нужен один` : 'не отмечен верный ответ');
    if (new Set(o.map(x => x.replace(/\s+/g, ' '))).size < o.length) err(n, 'одинаковые варианты');
    const key = norm(q) + '|' + o.map(norm).sort().join('|');
    if (seen.has(key)) (seen.get(key).startsWith(file) ? err : warn)(n, `такой вопрос уже есть: ${seen.get(key)}`);
    else seen.set(key, `${file}:${n}`);
    for (const t of [q, ...o]) {
      const mixed = t.match(/[\p{L}\d]*(?:\p{Script=Latin}\p{Script=Cyrillic}|\p{Script=Cyrillic}\p{Script=Latin})[\p{L}\d]*/u);
      if (mixed) warn(n, `русские и латинские буквы в одном слове: ${mixed[0]}`);
    }
    for (const t of o) {
      if (/^[A-HА-З1-8][.)]\s/u.test(t)) warn(n, `похоже, осталась буква варианта: ${t}`);
      if (/(?<!\p{L})(above|below|выше|ниже|перечисленн\p{L}*)(?!\p{L})|(?<!\p{L})[A-DА-Г]\s*(,|и|или|and|or|&)\s*[A-DА-Г](?!\p{L})/iu.test(t) && /all|none|both|все|всё|ни|оба|вариант|^[A-DА-Г]\s/iu.test(t)) warn(n, `варианты перемешиваются, ссылка на другие варианты собьёт: ${t}`);
    }
  }
  tests.push({ id, t: head['название'], d: head['описание'] || '', date: head['дата'], pl: plat, n: qs.length, ...(head['архив'] ? { arc: head['архив'] } : {}), qs: qs.map(x => [x.q, x.o, x.right[0]]) });
}

const only = process.argv[2];
if (only) {
  const t = tests.find(x => x.id === only);
  if (!t) errors.push(`теста «${only}» нет`);
  else t.qs.forEach(([q, o, a], i) => console.log(`${i + 1}. ${q}\n   = ${o[a] ?? '???'}   (вариантов: ${o.length})`));
}
if (warnings.length) console.log(`\nПроверить глазами (${warnings.length}):\n` + warnings.join('\n'));
if (errors.length) { console.log(`\nОШИБКИ (${errors.length}), tests.js не изменён:\n` + errors.join('\n')); process.exit(1); }
tests.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));   // новые сверху
writeFileSync(join(dir, '..', 'tests.js'), '// Собирается командой node tests/build.mjs, руками не править\nwindow.BISTRO_TESTS=' + JSON.stringify(tests, null, 1) + ';\n');
console.log('\nГотово: ' + tests.map(t => `${t.id} (${t.n}, Платонус ${t.pl})`).join(', '));
