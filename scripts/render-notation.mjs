import fs from 'node:fs';
import path from 'node:path';
import { renderNotation } from './notation-engine.mjs';

const root = process.cwd();
const bravuraSource = fs.readFileSync(path.join(root, 'node_modules', 'vexflow', 'build', 'esm', 'src', 'fonts', 'bravura.js'), 'utf8');
const bravuraDataUri = bravuraSource.match(/export const Bravura = '([^']+)'/)?.[1];
if (!bravuraDataUri) throw new Error('Unable to load VexFlow Bravura font.');

await renderNotation({
  style: `
      @font-face{font-family:Bravura;src:url(${bravuraDataUri}) format('woff2');}
      :root{color-scheme:light dark;--notation-ink:#1f2937;--notation-muted:#555555;--notation-alert:#b33a3a;--notation-green:#2e7d5b;--notation-blue:#1769aa;}
      svg{color:var(--notation-ink);}
      .vf-stave,.vf-stavebarline,.vf-clef,.vf-stavenote,.vf-notehead,
      .vf-stave *,.vf-stavebarline *,.vf-clef *,.vf-stavenote *,.vf-notehead *{fill:currentColor;stroke:currentColor;}
      .notation-overlay text:not([fill]){fill:currentColor;}
      .notation-overlay text[fill="#555555"]{fill:var(--notation-muted);}
      .notation-overlay text[fill="#b33a3a"]{fill:var(--notation-alert);}
      .notation-overlay text[fill="#2e7d5b"]{fill:var(--notation-green);}
      .notation-overlay text[fill="#1769aa"]{fill:var(--notation-blue);}
      @media(prefers-color-scheme:dark){
        :root{--notation-ink:#f3f4f6;--notation-muted:#cbd5e1;--notation-alert:#fca5a5;--notation-green:#86efac;--notation-blue:#93c5fd;}
      }
    `,
  measureText: (_, text) => ({ width: text.length * 8, actualBoundingBoxAscent: 10, actualBoundingBoxDescent: 3 }),
});
