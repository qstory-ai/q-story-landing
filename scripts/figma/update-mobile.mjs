// Refresh just the mobile blocks without rebuilding the desktop Figma export.
import { readFile, writeFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { mobileHeader, mobileSections } from './mobile.mjs';

const file = new URL('../../index.html', import.meta.url);
let html = await readFile(file, 'utf8');
const dom = new JSDOM(html, { includeNodeLocations: true });
const document = dom.window.document;
const sections = mobileSections();
const labelKeys = { 'Q-Story의 독서': 'compare', '교육적 지향점': 'think', '리포트': 'report', 'Q-Story가 주는 시간': 'benefit' };
const replacements = [...document.querySelectorAll('.m')].map(element => {
  const location = dom.nodeLocation(element);
  const parent = element.closest('section, footer');
  const id = parent?.tagName === 'FOOTER' ? 'footer' : parent?.id || labelKeys[parent?.getAttribute('aria-label')];
  const next = element.classList.contains('m-bar')
    ? mobileHeader(element.querySelector('img').getAttribute('src'))
    : sections[id];
  if (!next) throw new Error(`Missing mobile section: ${id}`);
  return { start: location.startOffset, end: location.endOffset, next };
});
for (const {start, end, next} of replacements.sort((a,b) => b.start-a.start)) {
  html = html.slice(0,start) + next + html.slice(end);
}
await writeFile(file, html);
const partnerFile = new URL('../../partner.html', import.meta.url);
let partnerHtml = await readFile(partnerFile, 'utf8');
const partnerDom = new JSDOM(partnerHtml, { includeNodeLocations: true });
const bar = partnerDom.window.document.querySelector('.m-bar');
if (!bar) throw new Error('Missing partner mobile header');
const location = partnerDom.nodeLocation(bar);
const header = mobileHeader(bar.querySelector('img').getAttribute('src')).replace('href="#top"', 'href="/"');
partnerHtml = partnerHtml.slice(0, location.startOffset) + header + partnerHtml.slice(location.endOffset);
await writeFile(partnerFile, partnerHtml);
console.log(`Updated ${replacements.length} mobile blocks`);
