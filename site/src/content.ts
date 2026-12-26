export const EMAIL = 'hirejaimin@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/jaimin-brahmbhatt';
export const GITHUB = 'https://github.com/JaiminBrahmbhatt';

/** `figure` names a drawing in figures.ts; `tile` is the colour behind it. */
export const META_WORK = [
  {figure: 'governance', tile: '#a9c3db', title: 'Access governance', text: 'Propagates access decisions from one central platform to the directory, productivity suite, and SaaS apps, keeping grants and removals consistent and auditable.'},
  {figure: 'directory', tile: '#e3d3b8', title: 'Directory engineering', text: 'Built a shared sync framework, removed a long-standing limit on very large groups, and made access changes faster and far more reliable.'},
  {figure: 'containment', tile: '#d97757', title: 'Identity containment', text: 'Cuts off a compromised identity across sessions, certificates, devices, and apps within minutes, preserving evidence for investigators.'},
  {figure: 'key', tile: '#bcd1ca', title: 'Phishing-resistant auth', text: 'Certificate-based workforce sign-in and automated hardware-bound credential lifecycles, including immediate revocation.'},
  {figure: 'certificate', tile: '#cbcadb', title: 'Certificate infrastructure', text: 'Rehabilitated a failing revocation service, then set a reliability and security standard now applied to new identity services by default.'},
  {figure: 'agent', tile: '#dfa88a', title: 'AI in identity security', text: 'Governed AI agent identities with least-privilege, deny-by-default policies; multi-agent incident investigation; ran an AI bootcamp that shipped a dozen production security tools.'},
  {figure: 'padlock', tile: '#b7c39c', title: 'Access hygiene', text: 'Automated stale-account cleanup, least-privilege lockdown of privileged actions, and vaulted, narrowly scoped admin credentials.'},
  {figure: 'book', tile: '#e6c1c1', title: 'Leadership', text: 'Internal education series on identity protocols, mentoring, and direct work with major identity vendors at enterprise scale.'},
] as const;

export const EARLIER = [
  {title: 'Adjunct Faculty, Computing Sciences', org: 'Texas A&M University–Corpus Christi', when: '2021', text: 'Taught core computer science courses in my final semester of graduate school; offered a full-time adjunct position at the end of the term.'},
  {title: 'Graduate & Research Assistant', org: 'Texas A&M University–Corpus Christi', when: '2020 – 2022', text: 'Machine-learning models of human behavior, neural networks for partial differential equations on HPC clusters, plus labs and recitations for core CS courses.'},
  {title: 'Web Developer', org: 'Gujarat Technological University Innovation Council', when: '2017 – 2018', text: 'Built web systems for a university platform serving tens of thousands of students.'},
];

export const PROJECTS: {tag: string; name: string; text: string; links: [string, string][]}[] = [
  {tag: 'Open source', name: 'Global Entry Appointment Scanner', text: 'Scans for open Global Entry and NEXUS interview slots and alerts when appointments appear.', links: [['GitHub repository', 'https://github.com/JaiminBrahmbhatt/Global-Entry-Appointment-Scanner']]},
  {tag: 'Community catalog', name: 'Muse Custom Connectors Catalog', text: 'Public, searchable catalog of community connector recipes for Muse, with safety rules and automated validation.', links: [['Live catalog', 'https://muse-custom-connectors.vercel.app'], ['GitHub repository', 'https://github.com/JaiminBrahmbhatt/muse-custom-connectors']]},
  {tag: 'Open source', name: 'slack-go contributions', text: 'Contributions to the widely used Go client for the Slack API, merged and shipped in a tagged release.', links: [['slack-go/slack', 'https://github.com/slack-go/slack']]},
  {tag: 'Award', name: 'Android development', text: 'Google India Challenge Scholarship recipient, for an Android application used at scale.', links: []},
];

export const SKILLS: [string, string[]][] = [
  ['Identity & security', ['Identity & access management', 'Access governance', 'Active Directory & directory services', 'PKI & certificate lifecycle', 'FIDO2 & certificate-based auth', 'SSO & SaaS identity', 'AI agent identity']],
  ['Engineering', ['Production engineering & reliability']],
  ['Languages', ['Go', 'Python', 'Java', 'C++', 'SQL', 'JavaScript']],
];

/** Fixed answers. Each one restates facts that appear elsewhere on the page. */
export const QUESTIONS: [string, string][] = [
  ['What do you do at Meta?', 'I design and operate enterprise identity infrastructure at very large scale: access governance, directories, certificates, workforce sign-in and identity containment. The goal is to turn one-off fixes into standards other teams build on by default.'],
  ['What if an identity is compromised?', 'It gets cut off across sessions, certificates, devices and apps within minutes, and the evidence is preserved for investigators.'],
  ['How do you handle AI agents?', 'Agents get governed identities with least-privilege, deny-by-default policies. I have also worked on multi-agent incident investigation, and ran an AI bootcamp that shipped a dozen production security tools.'],
  ['Have you taught?', 'Yes. I taught core computer science courses as adjunct faculty at Texas A&M University–Corpus Christi, and was offered a full-time adjunct position at the end of the term. At Meta, my work includes an internal education series on identity protocols, and mentoring.'],
  ['Which languages do you use?', 'Go, Python, Java, C++, SQL and JavaScript. My contributions to slack-go, a widely used Go client for the Slack API, were merged and shipped in a tagged release.'],
];
