// Fills resume.template.tex from src/content.ts and typesets it with pdflatex.
import {execFileSync} from 'node:child_process';
import {copyFileSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import * as c from './src/content.ts';

const special = {'\\': '\\textbackslash{}', '&': '\\&', '%': '\\%', $: '\\$', '#': '\\#', _: '\\_', '{': '\\{', '}': '\\}', '~': '\\textasciitilde{}', '^': '\\textasciicircum{}', '–': '--', '’': "'", '“': '``', '”': "''", '\u00a0': '~'};
const tex = s => s.replace(/[\\&%$#_{}~^–’“”\u00a0]/g, ch => special[ch]);
const url = s => s.replace(/[%#]/g, '\\$&');
const items = list => `      \\resumeItemListStart\n${list.map(t => `        \\resumeItem{${t}}`).join('\n')}\n      \\resumeItemListEnd`;
const job = (title, when, org, note, list) => `    \\resumeSubheading{${tex(title)}}{${tex(when)}}{${tex(org)}}{${tex(note)}}\n${items(list)}`;

const [joined, moved, senior] = c.PATH.map(p => p[0]);
const fill = {
  ROLE: tex(c.ROLE),
  EMAIL: tex(c.EMAIL),
  LINKEDIN: url(c.LINKEDIN),
  GITHUB: url(c.GITHUB),
  EXPERIENCE: [
    job('Senior Production Engineer, Identity & Access Management', `${joined} – Present`, 'Meta', `Production Engineer from ${moved}; Senior from ${senior}`,
      c.META_WORK.map(w => `\\textbf{${tex(w.title)}:} ${tex(w.brief ?? w.text)}`)),
    ...c.EARLIER.map(e => `    \\resumeOneLine{\\textbf{${tex(e.title)}}, \\textit{${tex(e.org)}}}{${tex(e.when)}}\n${items([tex(e.brief ?? e.text)])}`),
  ].join('\n'),
  PROJECTS: c.PROJECTS.filter(p => p.brief).map(p => {
    const name = `\\textbf{${tex(p.name)}}`;
    return `    \\resumeItem{${p.links[0] ? `\\href{${url(p.links[0][1])}}{${name}}` : name} $|$ ${tex(p.brief)}}`;
  }).join('\n'),
  PUBLICATIONS: c.PUBLICATIONS.map(p => `    \\resumeItem{${p.title ? `\\href{${url(p.link)}}{\\textbf{${tex(p.title)}}}, ${tex(p.venue)}` : tex(p.text)}}`).join('\n'),
  EDUCATION: c.EDUCATION.map(e => `    \\resumeOneLine{\\textbf{${tex(e.degree)}}, ${tex(e.school)}}{${tex(e.year)}}`).join('\n'),
  SKILLS: c.SKILLS.map(([group, list]) => `    \\resumeItem{\\textbf{${tex(group)}:} ${list.map(tex).join(', ')}}`).join('\n'),
};
const out = readFileSync('resume.template.tex', 'utf8').replace(/@@([A-Z]+)@@/g, (_, k) => {
  if (!(k in fill)) throw new Error(`Unknown marker ${k}`);
  return fill[k];
});
mkdirSync('.resume', {recursive: true});
mkdirSync('public', {recursive: true});
writeFileSync('.resume/resume.tex', out);
for (let i = 0; i < 2; i++) execFileSync('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', '-output-directory=.resume', '.resume/resume.tex'], {stdio: ['ignore', 'pipe', 'inherit']});
copyFileSync('.resume/resume.pdf', `public/${c.RESUME_PDF}`);
const pages = /Output written on .*\((\d+) page/.exec(readFileSync('.resume/resume.log', 'latin1').replace(/\n/g, ''))?.[1];
if (pages !== '1') console.warn(`The resume now runs to ${pages} pages. Shorten some text in src/content.ts to get back to one.`);
console.log(`Wrote public/${c.RESUME_PDF}`);
