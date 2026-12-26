/**
 * Security drawings in a 400 x 400 box. Shapes take one of five flat colours:
 * w white, r rose, m mint, c cobalt, n night. Line classes (lw, lr, lm, lc) use the same names.
 * Classes starting with "a-" are the entrance animations in site.css; --d is the delay.
 */
import type {CSSProperties, ReactNode} from 'react';

const at = (d: number, more?: Record<string, string>) => ({'--d': `${d}s`, ...more}) as CSSProperties;

const Person = ({x, y, s = 1, className = 'c'}: {x: number; y: number; s?: number; className?: string}) => (
  <g className={className} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy="-17" r="15" />
    <path d="M-29 31c0-19 12-30 29-30s29 11 29 30z" />
  </g>
);
const Check = ({x, y, r = 18, d = 0}: {x: number; y: number; r?: number; d?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 18})`}>
    <g className="a-pop" style={at(d)}><circle className="m" r="18" /><path className="ln" style={{strokeWidth: 5}} d="M-8 0l6 6 10-11" /></g>
  </g>
);
/** A small padlock on a mint disc. */
const Lock = ({x, y, s = 1}: {x: number; y: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle className="m" r="19" />
    <rect className="n" x="-9" y="-3" width="18" height="14" rx="2.5" />
    <path className="ln" style={{strokeWidth: 3.6}} d="M-5.500-3v-4a5.500 5.500 0 0 1 11 0v4" />
  </g>
);
const SHIELD = 'M0-108C28-88 58-80 90-78V-8C90 48 52 88 0 110-52 88-90 48-90-8V-78C-58-80-28-88 0-108z';

export const scenes: Record<string, ReactNode> = {
  // One platform hands the same decision to three systems.
  governance: <>
    <path className="lr a-draw" pathLength={1} d="M200 130v62M200 192H86v62M200 192h114v62M200 192v62" />
    <rect className="w" x="126" y="38" width="148" height="100" rx="10" />
    <path className="r" d="M136 38h128a10 10 0 0 1 10 10v16H126V48a10 10 0 0 1 10-10z" />
    <Person x={168} y={106} s={0.72} /><path className="lc" d="M204 92h46M204 112h32" />
    {[86, 200, 314].map((x, i) => <g key={x}><rect className="w" x={x - 44} y="250" width="88" height="94" rx="10" />
      {i === 0 && <path className="lc" d="M64 276h44M64 296h44M64 316h26" />}
      {i === 1 && <path className="lc" d="M180 280l20 15 20-15M178 276h44v36h-44z" />}
      {i === 2 && [[298, 280], [330, 280], [298, 312], [330, 312]].map(([a, b]) => <rect key={`${a}${b}`} className="c" x={a - 11} y={b - 11} width="22" height="22" rx="4" />)}
      <Check x={x + 40} y={250} d={0.55 + i * 0.16} /></g>)}
  </>,
  // The directory and its copy, kept in step.
  directory: <>
    <path className="w" d="M42 116v168c0 17 29 30 64 30s64-13 64-30V116z" /><ellipse className="r" cx="106" cy="116" rx="64" ry="27" />
    <path className="lc" d="M42 172c0 16 29 28 64 28s64-12 64-28M42 228c0 16 29 28 64 28s64-12 64-28" />
    <path className="lm a-slide" style={at(0.1, {'--x': '-22px'})} d="M184 172h34M206 158l14 14-14 14" />
    <path className="lm a-slide" style={at(0.25, {'--x': '22px'})} d="M220 236h-34M198 222l-14 14 14 14" />
    <rect className="w" x="236" y="86" width="128" height="230" rx="10" />
    {[124, 176, 228, 280].map((y, i) => <g key={y} className="a-slide" style={at(0.3 + i * 0.13, {'--x': '-26px'})}><circle className={i % 2 ? 'r' : 'c'} cx="264" cy={y} r="13" /><path className="lc" d={`M290 ${y}h${i === 1 ? 38 : 50}`} /></g>)}
  </>,
  // The identity stays whole inside the shield while its links come apart.
  containment: <>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => <g key={i}>
      <path className="lr" d={`M${200 + x * 82} ${200 + y * 82}l${x * 16} ${y * 16}`} />
      <g className="a-part" style={at(0.15 + i * 0.08, {'--x': `${-x * 22}px`, '--y': `${-y * 22}px`})}><path className="lr" d={`M${200 + x * 120} ${200 + y * 120}l${x * 18} ${y * 18}`} /><rect className="w" x={200 + x * 158 - 24} y={200 + y * 158 - 24} width="48" height="48" rx="9" /><path className="lc" d={`M${200 + x * 158 - 9} ${200 + y * 158 - 9}l18 18m0-18l-18 18`} /></g>
    </g>)}
    <g transform="translate(200 200)"><path className="w" d={SHIELD} /><Person x={0} y={-6} s={1.45} /></g>
    <g className="a-pop" style={at(0.55)}><Lock x={262} y={270} s={1.5} /></g>
  </>,
  // A hardware key goes in, and sign-in is approved.
  key: <>
    <rect className="w" x="44" y="92" width="226" height="156" rx="12" /><rect className="c" x="58" y="106" width="198" height="128" rx="4" />
    <path className="w" d="M24 260h266l-14 24H38z" />
    <Person x={157} y={148} s={0.9} className="w" />
    <rect className="r" x="98" y="192" width="118" height="24" rx="5" />{[118, 138, 158, 178, 196].map(x => <circle key={x} className="c" cx={x} cy="204" r="4.500" />)}
    <g className="a-slide" style={at(0.15, {'--x': '64px'})}><rect className="m" x="286" y="263" width="26" height="18" /><path className="ln" style={{strokeWidth: 3}} d="M294 269h10M294 275h10" /><rect className="r" x="308" y="250" width="78" height="44" rx="9" /><circle className="n" cx="342" cy="272" r="11" /><circle className="r" cx="370" cy="272" r="5" /></g>
    <Check x={256} y={106} r={27} d={0.75} />
  </>,
  certificate: <>
    <rect className="w" x="72" y="50" width="232" height="286" rx="10" />
    <path className="lc" d="M106 100h120M106 134h164M106 164h164M106 194h110" />
    <path className="lc" style={{strokeWidth: 5}} d="M106 284c14-26 22-26 20-4s14 6 20-6 12 12 32 4" />
    <g className="a-stamp" style={at(0.2)}><path className="r" d="M250 286l-22 82 36-18 36 18-10-82z" />
      <path className="m" d={Array.from({length: 32}, (_, i) => { const a = (i * Math.PI) / 16, r = i % 2 ? 50 : 58; return `${i ? 'L' : 'M'}${(268 + r * Math.sin(a)).toFixed(1)} ${(262 - r * Math.cos(a)).toFixed(1)}`; }).join('') + 'z'} />
      <circle className="n" cx="268" cy="262" r="35" /><path className="lm" d="M252 262l12 12 21-24" /></g>
  </>,
  // An AI agent wearing its own ID badge.
  agent: <>
    <path className="lr" d="M200 86V56" /><circle className="r" cx="200" cy="48" r="12" />
    <rect className="r" x="82" y="126" width="26" height="54" rx="8" /><rect className="r" x="292" y="126" width="26" height="54" rx="8" />
    <rect className="w" x="102" y="84" width="196" height="138" rx="30" /><rect className="n" x="126" y="112" width="148" height="70" rx="22" />
    <g className="a-blink"><circle className="m" cx="168" cy="147" r="13" /><circle className="m" cx="232" cy="147" r="13" /></g>
    <path className="w" d="M92 350c0-68 40-112 108-112s108 44 108 112z" />
    <g className="a-drop" style={at(0.15)}><path className="lr" d="M160 240l40 44 40-44" /><rect className="r" x="156" y="276" width="88" height="74" rx="8" /><Person x={182} y={315} s={0.6} className="n" /><path className="ln" style={{strokeWidth: 5}} d="M212 306h18M212 322h18" /></g>
    <Check x={246} y={278} r={20} d={0.7} />
  </>,
  padlock: <>
    <path className="a-close" fill="none" stroke="#ffc2d1" strokeWidth={30} style={at(0.15)} d="M134 200v-52a66 66 0 0 1 132 0v52" />
    <rect className="w" x="92" y="176" width="216" height="168" rx="18" />
    <circle className="c" cx="200" cy="244" r="23" /><path className="c" d="M189 250h22l8 48h-38z" />
    <Check x={302} y={184} r={27} d={0.5} />
  </>,
  // Teaching identity: a board and a class.
  book: <>
    <rect className="w" x="52" y="48" width="296" height="188" rx="10" /><path className="r" d="M52 58a10 10 0 0 1 10-10h276a10 10 0 0 1 10 10v12H52z" />
    <Person x={104} y={156} s={0.95} />
    <path className="lc a-draw" pathLength={1} style={at(0.1)} d="M146 156h52" />
    <g transform="translate(228 158) scale(.36)"><path className="c" d={SHIELD} /><path className="lw" style={{strokeWidth: 18}} d="M-32 0l24 24 42-46" /></g>
    <path className="lc a-draw" pathLength={1} style={at(0.45)} d="M264 156h26" /><rect className="c" x="298" y="138" width="34" height="36" rx="5" />
    {[[96, 'r'], [200, 'm'], [304, 'r']].map(([x, c], i) => <g key={x} className="a-slide" style={at(0.2 + i * 0.1, {'--y': '26px'})}><Person x={x as number} y={322} s={1.3} className={c as string} /></g>)}
  </>,
};

/** Project drawings, by project name. */
export const projectArt: Record<string, ReactNode> = {
  'Global Entry Appointment Scanner': <><rect className="w" x="66" y="84" width="268" height="246" rx="16" /><path className="r" d="M82 84h236a16 16 0 0 1 16 16v44H66v-44a16 16 0 0 1 16-16z" /><path className="lw" style={{strokeWidth: 18}} d="M134 62v44M266 62v44" />{[0, 1, 2, 3, 4, 5].map(i => <rect key={i} className={i === 4 ? 'm' : 'c'} x={100 + (i % 3) * 74} y={174 + (i > 2 ? 72 : 0)} width="52" height="50" rx="7" />)}<path className="ln" style={{strokeWidth: 9}} d="M188 270l10 11 19-22" /></>,
  'Muse Custom Connectors Catalog': <><path className="lw" style={{strokeWidth: 20}} d="M200 270v90M160 60v60M240 60v60" /><path className="w" d="M108 116h184v62a92 92 0 0 1-184 0z" /><path className="r" d="M108 116h184v30H108z" /><g transform="translate(200 202) scale(1.500)"><rect className="c" x="-13" y="-6" width="26" height="22" rx="3" /><path className="lc" style={{strokeWidth: 5}} d="M-7-6v-6a7 7 0 0 1 14 0v6" /></g></>,
  'Data-Intensive Lab': <>{[78, 166, 254].map((y, i) => <g key={y}><rect className={i === 1 ? 'r' : 'w'} x="70" y={y} width="260" height="70" rx="12" /><circle className={i === 1 ? 'n' : 'c'} cx="108" cy={y + 35} r="13" /><path className={i === 1 ? 'ln' : 'lc'} style={{strokeWidth: 11}} d={`M150 ${y + 35}h${[140, 90, 118][i]}`} /></g>)}</>,
  'insta-go-sdk': <><path className="w" d="M200 52l138 72v152l-138 72-138-72V124z" /><path className="r" d="M200 52l138 72-138 72-138-72z" /><path className="lc" style={{strokeWidth: 13}} d="M152 226l-32 26 32 34M248 226l32 26-32 34M214 224l-28 72" /></>,
  'Instagram Post Creator': <><rect className="w" x="52" y="74" width="296" height="252" rx="16" /><path className="r" d="M68 74h264a16 16 0 0 1 16 16v34H52V90a16 16 0 0 1 16-16z" /><path className="lc" style={{strokeWidth: 17}} d="M96 176l42 38-42 38M168 258h86" /></>,
  'Tabi Tango': <><rect className="r" x="126" y="66" width="190" height="244" rx="16" transform="rotate(12 220 190)" /><rect className="w" x="84" y="84" width="190" height="244" rx="16" /><path className="lc" style={{strokeWidth: 13}} d="M122 146h114M178 122v24M150 146c8 56 34 88 84 104M208 146c-8 56-34 88-84 104" /></>,
  'slack-go contributions': <><path className="lw" style={{strokeWidth: 17}} d="M126 112v176M126 176c0 46 148 6 148 62" /><circle className="r" cx="126" cy="94" r="36" /><circle className="w" cx="126" cy="306" r="36" /><circle className="m" cx="274" cy="262" r="42" /><path className="ln" style={{strokeWidth: 11}} d="M255 262l14 14 25-29" /></>,
  'WhatsApp Stickers App': <><path className="w" d="M88 74h224a30 30 0 0 1 30 30v138a30 30 0 0 1-30 30H176l-66 62v-62H88a30 30 0 0 1-30-30V104a30 30 0 0 1 30-30z" /><path className="r" d="M142 122h116v62a42 42 0 0 1-42 42h-74z" /><path className="m" d="M258 184a42 42 0 0 1-42 42c4-22 18-38 42-42z" /><circle className="n" cx="178" cy="156" r="9" /><circle className="n" cx="222" cy="156" r="9" /><path className="ln" style={{strokeWidth: 8}} d="M176 182c8 11 28 11 38-1" /></>,
  'Android development': <><rect className="w" x="104" y="46" width="172" height="308" rx="24" /><rect className="c" x="122" y="82" width="136" height="224" rx="4" /><path className="lc" style={{strokeWidth: 10}} d="M174 330h32" /><path className="r" d="M232 250l-18 88 42-20 42 20-18-88z" /><circle className="m" cx="256" cy="220" r="52" /><path className="n" d="M256 188l10 21 23 3-17 16 5 23-21-11-21 11 5-23-17-16 23-3z" /></>,
};

export function Scene({name, label}: {name: string; label?: string}) {
  return <svg className="art" viewBox="0 0 400 400" {...(label ? {role: 'img', 'aria-label': label} : {'aria-hidden': true})}>{scenes[name]}</svg>;
}

const NODES = [
  {x: 72, y: 76, name: 'Sessions', draw: <><rect className="w" x="-46" y="-36" width="92" height="72" rx="8" /><path className="r" d="M-38-36h76a8 8 0 0 1 8 8v11h-92v-11a8 8 0 0 1 8-8z" /><path className="lc" style={{strokeWidth: 6}} d="M-28 2h34M-28 18h54" /></>},
  {x: 328, y: 76, name: 'Certificates', draw: <><rect className="w" x="-34" y="-44" width="68" height="84" rx="7" /><path className="lc" style={{strokeWidth: 6}} d="M-19-24h38M-19-8h22" /><path className="r" d="M6 20l-5 30 13-7 13 7-5-30z" /><circle className="r" cx="14" cy="16" r="15" /><circle className="c" cx="14" cy="16" r="6" /></>},
  {x: 72, y: 314, name: 'Devices', draw: <><rect className="w" x="-42" y="-34" width="84" height="56" rx="7" /><rect className="c" x="-34" y="-26" width="68" height="40" rx="2" /><path className="w" d="M-54 26H54l-8 12h-92z" /><path className="lr" style={{strokeWidth: 6}} d="M-12-6h24" /></>},
  {x: 328, y: 314, name: 'Apps', draw: <>{[[-20, -20, 'w'], [20, -20, 'r'], [-20, 20, 'r'], [20, 20, 'w']].map(([x, y, c]) => <rect key={`${x}${y}`} className={c as string} x={(x as number) - 17} y={(y as number) - 17} width="34" height="34" rx="8" />)}</>},
];

/** A person and what their identity opens. The first `cut` links are severed and locked. */
export function IdentityMap({cut}: {cut: number}) {
  const done = cut === NODES.length;
  return (
    <svg className="art map" viewBox="0 0 400 400" role="img" aria-label={done ? 'A person inside a shield, cut off from locked sessions, certificates, devices and apps' : 'A person linked to their sessions, certificates, devices and apps'}>
      {NODES.map((n, i) => {
        const ux = Math.sign(n.x - 200), uy = Math.sign(n.y - 195);
        const x1 = 200 + ux * 43, y1 = 195 + uy * 41, x2 = n.x - ux * 34, y2 = n.y - uy * 32;
        return (
          <g key={n.name} className={i < cut ? 'node is-cut' : 'node'}>
            <path className="link" pathLength={100} d={`M${x1} ${y1}L${x2} ${y2}`} />
            <circle className="packet m" cx={x1} cy={y1} r="5.5" style={at(i * 0.45, {'--x': `${x2 - x1}px`, '--y': `${y2 - y1}px`})} />
            <g transform={`translate(${n.x} ${n.y})`}>
              <g className="thing">{n.draw}</g>
              <g className="node-lock"><Lock x={-ux * 4} y={0} s={1.25} /></g>
              <text y={66}>{n.name}</text>
            </g>
          </g>
        );
      })}
      <g transform="translate(200 195)">
        <path className={done ? 'guard is-on' : 'guard'} d={SHIELD} />
        <circle className={done ? 'core is-on' : 'core'} r="54" /><Person x={0} y={-3} s={1.12} />
      </g>
    </svg>
  );
}
