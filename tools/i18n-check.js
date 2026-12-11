// Prüft die Sprachdateien gegen die App: node tools/i18n-check.js
// - jeder Oberflächentext der App (tx('…'), data-t, Titel, Assistent-Optionen, Hinweise) hat eine Übersetzung
// - Platzhalter wie {n} stehen auch in der Übersetzung
// - Inhalte (Übungen, Rezepte, Knie-Phasen, Einheiten …) sind vollständig und gleich aufgebaut
// Mit --keys gibt es nur die Liste der Oberflächentexte aus (für neue Übersetzungen).
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const un = s => s.replace(/\\(.)/g, '$1');
const keys = new Set();
const add = (re, src) => { for (const m of (src || html).matchAll(re)) keys.add(un(m[1])); };
add(/\btx\(\s*'((?:[^'\\]|\\.)*)'/g);
add(/\bdata-ta?="([^"]+)"/g);
add(/lsSet\(NKEY, '((?:[^'\\]|\\.)*)'\)/g);
add(/cloudMsg\('((?:[^'\\]|\\.)+)'/g); // Statuszeile: Schlüssel werden erst beim Anzeigen übersetzt
add(/cloudSync\([^,]+, '((?:[^'\\]|\\.)*)'\)/g);
const block = name => { const m = new RegExp('const ' + name + ' = \\{([\\s\\S]*?)\\n\\};|const ' + name + ' = \\{([^\\n]*)\\};').exec(html); return m ? m[1] || m[2] : ''; };
add(/: '((?:[^'\\]|\\.)*)'/g, block('TITLES'));
add(/: '((?:[^'\\]|\\.)*)'/g, block('GTEXT'));
add(/\['[\w]+', '((?:[^'\\]|\\.)*)'\]/g, block('CO_OPT'));
const list = [...keys].sort();
if (process.argv.includes('--keys')) { process.stdout.write(JSON.stringify(list, null, 1)); process.exit(0); }

// Inhalte der App (deutsche Quelle) für den Vergleich
const ids = re => [...html.matchAll(re)].map(m => m[1]);
const libBlock = /const LIB_ROWS = \{([\s\S]*?)\n\};/.exec(html)[1];
const want = {
  lib: ids.call(null, /'([\w-]+)\|/g).filter(id => libBlock.includes("'" + id + '|')),
  recipes: [.../const RECIPES = \[([\s\S]*?)\n\];/.exec(html)[1].matchAll(/^  \{ id: '([\w-]+)'/gm)].map(m => m[1]),
  t0: Object.keys(vm.runInNewContext('(' + /const T0 = (\{[\s\S]*?\n\});/.exec(html)[1] + ')'))
};
let bad = 0;
const err = m => { bad++; console.log('  ' + m); };
const shape = (a, b, p) => {
  if (Array.isArray(a)) { if (!Array.isArray(b) || a.length !== b.length) return err(p + ': Länge ' + (b && b.length) + ' statt ' + a.length); a.forEach((x, i) => shape(x, b[i], p + '[' + i + ']')); }
  else if (a && typeof a === 'object') { if (!b || typeof b !== 'object') return err(p + ': fehlt'); Object.keys(a).forEach(k => shape(a[k], b[k], p + '.' + k)); }
  else if (typeof a === 'string' && (typeof b !== 'string' || (a && !b))) err(p + ': fehlt');
};
const packs = {};
for (const code of ['it', 'en']) {
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, 'i18n', code + '.js'), 'utf8'), ctx);
  packs[code] = ctx.window.I18N[code];
}
for (const code of Object.keys(packs)) {
  const P = packs[code], before = bad;
  console.log(code + ':');
  for (const k of list) {
    const v = P.ui[k];
    if (typeof v !== 'string' || !v.trim()) { err('fehlt: ' + JSON.stringify(k)); continue; }
    const ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
    if (ph(k) !== ph(v)) err('Platzhalter passen nicht: ' + JSON.stringify(k) + ' → ' + JSON.stringify(v));
  }
  Object.keys(P.ui).filter(k => !keys.has(k)).forEach(k => console.log('  (nicht mehr verwendet) ' + JSON.stringify(k)));
  want.lib.forEach(id => { if (!P.data.lib[id] || !P.data.lib[id].name) err('Übung fehlt: ' + id); });
  want.recipes.forEach(id => { if (!P.data.recipes[id] || !P.data.recipes[id].t) err('Rezept fehlt: ' + id); });
  want.t0.forEach(id => { if (!P.data.t0[id] || !P.data.t0[id].name) err('Einheit fehlt: ' + id); });
  ['DS', 'DL', 'MON'].forEach((k, i) => { if (!P.days || !Array.isArray(P.days[k]) || P.days[k].length !== [7, 7, 12][i]) err('days.' + k + ' unvollständig'); });
  if (code !== 'it') shape(packs.it.data, P.data, 'data');
  if (bad === before) console.log('  OK: ' + list.length + ' Oberflächentexte und alle Inhalte übersetzt');
}
process.exit(bad ? 1 : 0);
