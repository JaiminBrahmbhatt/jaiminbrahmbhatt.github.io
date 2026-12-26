import {useEffect, useRef, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {Theme} from '@astryxdesign/core/theme';
import {Token} from '@astryxdesign/core/Token';
import {EARLIER, EMAIL, GITHUB, LINKEDIN, META_WORK, NEEDS, PATH, PROJECTS, SKILLS} from './content';
import {drawBraid, drawSeal, sealFor, seals, type Seal} from './seals';
import {engravedTheme} from './theme';
import {useEngraving} from './useEngraving';

const mail = `mailto:${EMAIL}`;
const external = {target: '_blank', rel: 'me noopener noreferrer'};

const PARTS = ['Sessions', 'Certificates', 'Devices', 'Apps'];
const CORNERS = [[0.17, 0.17], [0.83, 0.17], [0.17, 0.83], [0.83, 0.83]];
const WAVES = [seals.directory, seals.certificate, seals.agent, seals.governance];

/** One identity seal tied to four others. Containing it cuts each tie and voids that seal. */
function Containment() {
  const [cut, setCut] = useState(0);
  const [running, setRunning] = useState(false);
  const amount = useRef([0, 0, 0, 0]);
  const canvas = useEngraving(({c, w, spin, drawn, dt, still, inks}) => {
    let busy = false;
    c.lineWidth = Math.max(0.7, w / 640);
    CORNERS.forEach(([x, y], i) => {
      const goal = i < cut ? 1 : 0, now = amount.current[i];
      amount.current[i] = still || Math.abs(goal - now) < 0.004 ? goal : now + (goal - now) * (1 - Math.exp(-5 * dt));
      const v = amount.current[i];
      if (v !== goal) busy = true;
      const cx = w / 2, cy = w / 2, ux = Math.SQRT1_2 * Math.sign(x - 0.5), uy = Math.SQRT1_2 * Math.sign(y - 0.5);
      const near = w * 0.238, far = w * 0.135;
      c.globalAlpha = 1 - v * 0.5;
      c.strokeStyle = inks[2];
      drawBraid(c, cx + ux * near, cy + uy * near, x * w - ux * far, y * w - uy * far, w * 0.014, spin, v, drawn);
      drawSeal(c, {x: x * w, y: y * w, size: w * 0.135, from: WAVES[i], to: WAVES[i], mix: 0, spin: -spin, inks: [inks[1], inks[1], inks[2]], drawn, flat: v, copies: 7, points: 260});
      c.globalAlpha = 1;
    });
    const all = amount.current.reduce((a, b) => a + b, 0) / 4;
    drawSeal(c, {x: w / 2, y: w / 2, size: w * 0.245, from: seals.hero, to: seals.containment, mix: all, spin, inks: [inks[0], inks[1], inks[2]], drawn});
    return busy;
  }, [cut]);
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      setCut(cut + 1);
      if (cut + 1 === PARTS.length) setRunning(false);
    }, cut === 0 ? 120 : 520);
    return () => clearTimeout(id);
  }, [running, cut]);
  const done = cut === PARTS.length;
  return (
    <figure className="demo">
      <div className="demo-art">
        <canvas ref={canvas} role="img" aria-label={done ? 'An identity seal, cut off from its sessions, certificates, devices and apps' : 'An identity seal tied to its sessions, certificates, devices and apps'} />
        {PARTS.map((p, i) => <span key={p} className={`part part-${i}`}>{p}{i < cut && <b>Revoked</b>}</span>)}
      </div>
      <figcaption>
        <span aria-live="polite">{done ? 'Contained. Evidence kept for investigators.' : 'One identity, and everything it opens.'}</span>
        <button type="button" className="demo-button" disabled={running} onClick={() => (done ? setCut(0) : setRunning(true))}>{done ? 'Restore access' : 'Contain this identity'}</button>
      </figcaption>
    </figure>
  );
}

function MetaWork() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const morph = useRef({from: seals.governance, to: seals.governance, mix: 1});
  const canvas = useEngraving(({c, w, h, spin, drawn, dt, still, inks}) => {
    const m = morph.current, goal = seals[META_WORK[active].seal];
    if (m.to !== goal) {
      // Start again from whichever seal the current blend is closer to.
      morph.current = {from: m.mix > 0.5 ? m.to : m.from, to: goal, mix: 0};
    }
    const n = morph.current;
    n.mix = still ? 1 : Math.min(1, n.mix + dt / 0.75);
    const e = n.mix < 0.5 ? 4 * n.mix ** 3 : 1 - (2 - 2 * n.mix) ** 3 / 2;
    drawSeal(c, {x: w / 2, y: h / 2, size: Math.min(w, h) * 0.49, from: n.from, to: n.to, mix: e, spin: spin + e * 1.2, inks, drawn});
    return n.mix < 1;
  }, [active]);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = innerHeight * (innerWidth < 860 ? 0.62 : 0.45);
      let hit = 0;
      [...list.current!.children].forEach((el, i) => { if (el.getBoundingClientRect().top <= line) hit = i; });
      setActive(hit);
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read();
    addEventListener('scroll', on, {passive: true});
    addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return (
    <div className="work">
      <ol className="work-list" ref={list}>
        {META_WORK.map((w, i) => (
          <li key={w.title} className={i === active ? 'is-active' : undefined}>
            <Heading level={4}>{w.title}</Heading>
            <Text as="p" type="large">{w.text}</Text>
          </li>
        ))}
      </ol>
      <div className="work-art"><canvas ref={canvas} aria-hidden="true" /></div>
    </div>
  );
}

const ENTRIES = new Map([
  ...META_WORK.map(w => [w.title, w.text] as [string, string]),
  ...EARLIER.map(w => [w.title, w.text] as [string, string]),
  ...PROJECTS.map(w => [w.name, w.text] as [string, string]),
]);

function Needs() {
  const [pick, setPick] = useState(0);
  return (
    <section className="needs" aria-labelledby="needs">
      <div className="wrap">
        <Heading level={2} id="needs">What are you looking for?</Heading>
        <div className="chips" role="group" aria-labelledby="needs">
          {NEEDS.map(([label], i) => <Button key={label} label={label} size="lg" variant={i === pick ? 'primary' : 'secondary'} aria-pressed={i === pick} onClick={() => setPick(i)} />)}
        </div>
        <ul key={pick} className="matches" aria-live="polite">
          {NEEDS[pick][1].map(t => (
            <li key={t}>
              <Heading level={3}>{t}</Heading>
              <Text as="p">{ENTRIES.get(t)}</Text>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function StillSeal({seal, className, copies, points}: {seal: Seal; className: string; copies?: number; points?: number}) {
  const canvas = useEngraving(({c, w, spin, drawn, inks}) => {
    drawSeal(c, {x: w / 2, y: w / 2, size: w * 0.49, from: seal, to: seal, mix: 0, spin, inks, drawn, copies, points});
    return false;
  }, []);
  return <canvas className={className} ref={canvas} aria-hidden="true" />;
}

const PROJECT_SEALS = PROJECTS.map(p => sealFor(p.name));

export function App() {
  return (
    <Theme theme={engravedTheme} mode="system">
      <header className="bar">
        <nav className="wrap" aria-label="Sections">
          <a className="brand" href="#top">Jaimin Brahmbhatt</a>
          <a className="inner" href="#experience">Experience</a>
          <a className="inner" href="#projects">Projects</a>
          <a className="inner" href="#skills">Skills</a>
          <a className="mail" href={mail}>Email me</a>
        </nav>
      </header>
      <main id="top">
        <section className="hero" aria-label="Introduction">
          <div className="wrap hero-grid">
            <Heading level={1} type="display-1">Jaimin Brahmbhatt</Heading>
            <div className="hero-text">
              <p className="role">Senior Production Engineer, Identity &amp; Access Management at Meta</p>
              <p className="lede">I design and operate enterprise identity infrastructure at very large scale, turning one-off fixes into standards other teams build on by default. Reached senior level in under three years.</p>
              <p className="hero-links">
                <a className="solid" href={mail}>{EMAIL}</a>
                <a href={LINKEDIN} {...external}>LinkedIn</a>
                <a href={GITHUB} {...external}>GitHub</a>
              </p>
            </div>
            <Containment />
          </div>
          <p className="mrz" aria-hidden="true"><span>{'BRAHMBHATT<<JAIMIN<<SENIOR<PRODUCTION<ENGINEER<<IDENTITY<AND<ACCESS<MANAGEMENT'.padEnd(150, '<')}</span></p>
        </section>

        <section className="wrap questions" aria-label="What identity work means">
          <Heading level={2}>Every login, request and open file comes down to two questions.</Heading>
          <div className="pair">
            <p>Is this person, device or program really who it claims to be?</p>
            <p>Should it be allowed to do this right now?</p>
          </div>
          <Text as="p" type="large" color="secondary">I build the systems that answer both, and that take access away the moment it should end.</Text>
        </section>

        <Needs />

        <section className="wrap block" aria-labelledby="experience">
          <Heading level={2} id="experience">Experience</Heading>
          <article>
            <div className="job-head">
              <Heading level={3}>Senior Production Engineer, IAM</Heading>
              <Text color="secondary">Meta, 2022 – present</Text>
            </div>
            <ol className="path">{PATH.map(([when, what]) => <li key={when}><b>{when}</b><span>{what}</span></li>)}</ol>
            <MetaWork />
          </article>
          <div className="rows">
            {EARLIER.map(j => (
              <article key={j.title} className="row">
                <div>
                  <Heading level={3}>{j.title}</Heading>
                  <Text as="p" color="secondary">{j.org}, {j.when}</Text>
                </div>
                <Text as="p" type="large">{j.text}</Text>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap block" aria-labelledby="projects">
          <Heading level={2} id="projects">Selected public projects</Heading>
          <div className="projects">
            {PROJECTS.map((p, i) => (
              <article key={p.name}>
                <StillSeal className="project-seal" seal={PROJECT_SEALS[i]} copies={8} points={260} />
                <div>
                  <Heading level={3}>{p.name}</Heading>
                  <Text as="p" color="secondary">{p.tag}</Text>
                  <Text as="p">{p.text}</Text>
                  {p.links.length > 0 && <p className="links">{p.links.map(([label, href]) => <Link key={href} href={href} isExternalLink hasUnderline label={`${p.name}: ${label}`}>{label}</Link>)}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap block two" aria-label="Publications and education">
          <div>
            <Heading level={2} id="publications">Publications</Heading>
            <Heading level={3}>A Conceptual Framework for a Blockchain-based Tax Payment Financial Service</Heading>
            <p className="links"><Text color="secondary">IEEE CSCI 2021</Text><Link href="https://doi.org/10.1109/CSCI54926.2021.00296" isExternalLink hasUnderline>doi:10.1109/CSCI54926.2021.00296</Link></p>
            <Text as="p" type="large">Peer-reviewed IEEE work on smart energy systems, ISEEIE 2022. The two papers have been cited 13 times as of May 2026, including by Indonesia’s Directorate General of Taxes and a research group at Kaunas University of Technology.</Text>
          </div>
          <div>
            <Heading level={2} id="education">Education</Heading>
            <Heading level={3}>M.S. in Computer Science</Heading>
            <Text as="p" color="secondary">Texas A&amp;M University–Corpus Christi, 2021</Text>
            <Heading level={3}>B.E. in Computer Engineering</Heading>
            <Text as="p" color="secondary">Gujarat Technological University, 2019</Text>
          </div>
        </section>

        <section className="wrap block" aria-labelledby="skills">
          <Heading level={2} id="skills">Skills</Heading>
          <div className="rows">
            {SKILLS.map(([group, items]) => (
              <div key={group} className="row">
                <Heading level={3}>{group}</Heading>
                <div className="tokens">{items.map(s => <Token key={s} label={s} size="lg" />)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="contact" aria-labelledby="contact">
          <StillSeal className="contact-seal" seal={seals.certificate} />
          <div className="wrap">
            <Heading level={2} type="display-2" id="contact">Let’s talk identity security.</Heading>
            <p>The fastest way to reach me is email.</p>
            <a className="big-mail" href={mail}>{EMAIL}</a>
            <footer>
              <a href={LINKEDIN} {...external}>LinkedIn</a>
              <a href={GITHUB} {...external}>GitHub</a>
              <button type="button" onClick={() => print()}>Print or save as PDF</button>
            </footer>
          </div>
        </section>
      </main>
    </Theme>
  );
}
