import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/** The published language set, mirroring scripts/build-lang-switch.mjs. */
const LOCALES = [
  'zh', 'zh-Hant', 'en', 'ar', 'de', 'es', 'fr', 'hi', 'id', 'it',
  'ja', 'ko', 'nl', 'pl', 'pt', 'ru', 'th', 'tr', 'vi',
];

test('language switchers are in sync in every document', () => {
  execFileSync(process.execPath, [join(root, 'scripts/build-lang-switch.mjs'), '--check'], {
    cwd: root,
    stdio: 'pipe',
  });
});

test('every locale carries metadata and an existing detail document', () => {
  for (const locale of LOCALES) {
    const path = join(root, 'locale', `${locale}.json`);
    const { meta } = JSON.parse(readFileSync(path, 'utf8'));
    assert.equal(meta.detail, `docs/DETAIL.${locale}.md`, locale);
    assert.ok(meta.title.trim() !== '', locale);
    assert.ok(meta.description.trim() !== '', locale);
    assert.ok(existsSync(join(root, meta.detail)), meta.detail);
  }
  const files = readdirSync(join(root, 'locale')).filter((name) => name.endsWith('.json'));
  assert.deepEqual(files.map((name) => name.replace(/\.json$/u, '')).sort(), [...LOCALES].sort());
});

test('docs/readme mirrors the locale set, with the Chinese README at the repository root', () => {
  const files = readdirSync(join(root, 'docs/readme'))
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.replace(/\.md$/u, ''))
    .sort();
  const expected = LOCALES.filter((locale) => locale !== 'zh').sort();
  assert.deepEqual(files, expected);
  for (const locale of expected) {
    assert.ok(existsSync(join(root, 'docs', `DETAIL.${locale}.md`)), locale);
  }
  assert.ok(existsSync(join(root, 'docs', 'DETAIL.zh.md')));
});

test('the root README links to every translated README and names the current one', () => {
  const readme = readFileSync(join(root, 'README.md'), 'utf8');
  for (const locale of LOCALES) {
    if (locale === 'zh') {
      assert.match(readme, /\*\*简体中文\*\*/u);
    } else {
      assert.ok(readme.includes(`docs/readme/${locale}.md`), locale);
    }
  }
});
