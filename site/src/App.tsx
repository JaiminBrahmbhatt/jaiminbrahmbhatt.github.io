import {useEffect, useMemo, useRef, useState, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {ChatMessage, ChatMessageBubble} from '@astryxdesign/core/Chat';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {Theme} from '@astryxdesign/core/theme';
import {Token} from '@astryxdesign/core/Token';
import {EARLIER, EMAIL, GITHUB, LINKEDIN, META_WORK, PROJECTS, QUESTIONS, SKILLS} from './content';
import {figures, identity} from './figures';
import {Marks} from './Marks';
import {paperTheme} from './theme';

const mail = `mailto:${EMAIL}`;
const external = {target: '_blank', rel: 'me noopener noreferrer'};
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Three strokes that keep trading places while something is under way. */
function Working({children}: {children: ReactNode}) {
  return (
    <span className="working">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /><path d="M5 12h14" /><path d="M5 12h14" /></svg>
      <span className="shimmer">{children}</span>
    </span>
  );
}

const PARTS = ['Sessions', 'Certificates', 'Devices', 'Apps'];
const LABEL_AT = [[78, 26], [319, 16], [78, 390], [323, 390]];
const STATES = Array.from({length: 5}, (_, i) => identity(i));

function Containment() {
  const [cut, setCut] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      setCut(cut + 1);
      if (cut + 1 === PARTS.length) setRunning(false);
    }, cut === 0 ? 350 : 750);
    return () => clearTimeout(id);
  }, [running, cut]);
  const done = cut === PARTS.length;
  const press = () => {
    if (done) setCut(0);
    else if (reduced()) setCut(PARTS.length);
    else setRunning(true);
  };
  return (
    <figure className="stage hero-stage">
      <Marks strokes={STATES[cut]} from={figures.page} label={done ? 'A person, cut off from their sessions, certificates, devices and apps' : 'A person linked to their sessions, certificates, devices and apps'}>
        {PARTS.map((p, i) => <text key={p} x={LABEL_AT[i][0]} y={LABEL_AT[i][1]} className={i < cut ? 'part is-cut' : 'part'}>{p}</text>)}
      </Marks>
      <figcaption>
        <span className="status" aria-live="polite">
          {running ? <Working>{`Revoking ${PARTS[cut]?.toLowerCase()}`}</Working>
            : done ? 'Contained. Evidence kept for investigators.'
            : 'One identity, and everything it opens.'}
        </span>
        <Button label={done ? 'Restore access' : 'Contain this identity'} variant="primary" onClick={press} isDisabled={running} />
      </figcaption>
    </figure>
  );
}

function MetaWork() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = innerHeight * (innerWidth < 860 ? 0.62 : 0.45);
      const items = [...list.current!.children];
      let hit = 0;
      items.forEach((el, i) => { if (el.getBoundingClientRect().top <= line) hit = i; });
      setActive(hit);
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read();
    addEventListener('scroll', on, {passive: true});
    addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  const now = META_WORK[active];
  return (
    <div className="work">
      <div className="work-stage">
        <div className="stage" style={{backgroundColor: now.tile}}>
          <Marks strokes={figures[now.figure]} label={`Drawing for ${now.title}`} />
        </div>
      </div>
      <ol className="work-list" ref={list}>
        {META_WORK.map((w, i) => (
          <li key={w.title} className={i === active ? 'is-active' : undefined}>
            <Heading level={4}>{w.title}</Heading>
            <Text as="p" type="large">{w.text}</Text>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Ask() {
  const [pick, setPick] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const words = useMemo(() => (pick === null ? [] : QUESTIONS[pick][1].split(' ')), [pick]);
  useEffect(() => {
    if (pick === null || shown > words.length) return;
    const id = setTimeout(() => setShown(shown + 1), shown === 0 ? 900 : 38);
    return () => clearTimeout(id);
  }, [pick, shown, words]);
  const ask = (i: number) => { setPick(i); setShown(reduced() ? QUESTIONS[i][1].length : 0); };
  return (
    <section className="ask" aria-labelledby="ask">
      <div className="wrap ask-grid">
        <div>
          <Heading level={2} id="ask">Ask this resume</Heading>
          <Text as="p" type="large" color="secondary">Pick a question. Every answer comes straight from this page.</Text>
          <div className="questions">
            {QUESTIONS.map(([q], i) => <Button key={q} label={q} size="lg" variant={i === pick ? 'primary' : 'secondary'} onClick={() => ask(i)} />)}
          </div>
        </div>
        <div className="thread">
          {pick === null
            ? <p className="hint">Your answer will appear here.</p>
            : <>
                <ChatMessage sender="user"><ChatMessageBubble>{QUESTIONS[pick][0]}</ChatMessageBubble></ChatMessage>
                <ChatMessage sender="assistant">
                  <p className="answer">
                    {shown === 0 ? <Working>Reading the resume</Working> : <>
                      <span aria-hidden="true">{words.slice(0, shown).map((w, i) => <span key={`${pick}-${i}`} className="word">{w} </span>)}</span>
                      <span className="sr" role="status">{QUESTIONS[pick][1]}</span>
                    </>}
                  </p>
                </ChatMessage>
              </>}
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <Theme theme={paperTheme} mode="system">
      <header className="bar">
        <nav className="wrap" aria-label="Sections">
          <a className="brand" href="#top">Jaimin Brahmbhatt</a>
          <span className="bar-links">
            <Button label="Experience" variant="ghost" size="sm" href="#experience" />
            <Button label="Projects" variant="ghost" size="sm" href="#projects" />
            <Button label="Skills" variant="ghost" size="sm" href="#skills" />
          </span>
          <Button label="Email me" variant="primary" size="sm" href={mail} />
        </nav>
      </header>
      <main id="top">
        <section className="wrap hero" aria-label="Introduction">
          <div className="hero-text">
            <Heading level={1} type="display-1">Jaimin Brahmbhatt</Heading>
            <p className="role">Senior Production Engineer, Identity &amp; Access Management at Meta</p>
            <Text as="p" type="large" color="secondary">I design and operate enterprise identity infrastructure at very large scale, turning one-off fixes into standards other teams build on by default. Reached senior level in under three years.</Text>
            <div className="actions">
              <Button label={EMAIL} variant="primary" size="lg" href={mail} />
              <Button label="LinkedIn" size="lg" href={LINKEDIN} {...external} />
              <Button label="GitHub" size="lg" href={GITHUB} {...external} />
            </div>
          </div>
          <Containment />
        </section>

        <section className="wrap block" aria-labelledby="experience">
          <Heading level={2} id="experience">Experience</Heading>
          <article>
            <div className="job-head">
              <Heading level={3}>Senior Production Engineer, IAM</Heading>
              <Text color="secondary">Meta, 2022 – present</Text>
            </div>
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

        <Ask />

        <section className="wrap block" aria-labelledby="projects">
          <Heading level={2} id="projects">Selected public projects</Heading>
          <div className="rows">
            {PROJECTS.map(p => (
              <article key={p.name} className="row">
                <div>
                  <Heading level={3}>{p.name}</Heading>
                  <Text as="p" color="secondary">{p.tag}</Text>
                </div>
                <div>
                  <Text as="p" type="large">{p.text}</Text>
                  {p.links.length > 0 && <p className="links">{p.links.map(([label, href]) => <Link key={href} href={href} isExternalLink hasUnderline>{label}</Link>)}</p>}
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
            <Text as="p" type="large">Peer-reviewed IEEE work on smart energy systems, ISEEIE 2022. Both papers cited by later researchers, including a national tax authority.</Text>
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
