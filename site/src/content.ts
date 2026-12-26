export const EMAIL = 'hirejaimin@gmail.com';
export const RESUME_PDF = 'Jaimin-Brahmbhatt-Resume.pdf';
export const ROLE = 'Senior Production Engineer, Identity & Access Management at Meta';
export const LINKEDIN = 'https://www.linkedin.com/in/jaimin-brahmbhatt';
export const GITHUB = 'https://github.com/JaiminBrahmbhatt';

/** `art` names a drawing in art.tsx. */
export const META_WORK = [
  {art: 'governance', title: 'Access governance', text: 'Propagates access decisions from one central platform to the directory, productivity suite, and SaaS apps, keeping grants and removals consistent and auditable.'},
  {art: 'directory', title: 'Directory engineering', text: 'Built a shared sync framework, removed a long-standing limit on very large groups, and made access changes faster and far more reliable.'},
  {art: 'containment', title: 'Identity containment', text: 'Cuts off a compromised identity across sessions, certificates, devices, and apps within minutes. The account itself stays intact, preserving evidence for investigators, and access can be restored.'},
  {art: 'key', title: 'Phishing-resistant auth', text: 'Certificate-based workforce sign-in and automated hardware-bound credential lifecycles, including immediate revocation.'},
  {art: 'certificate', title: 'Certificate infrastructure', text: 'Rehabilitated a failing revocation service, then set a reliability and security standard now applied to new identity services by default.'},
  {art: 'agent', title: 'AI in identity security', text: 'Governed identities for AI agents, with least-privilege, deny-by-default policies and secrets that no person ever sees. Multi-agent incident investigation, and an AI bootcamp that shipped a dozen production security tools.'},
  {art: 'padlock', title: 'Access hygiene', text: 'Automated stale-account cleanup, least-privilege lockdown of privileged actions, and vaulted, narrowly scoped admin credentials.'},
  {art: 'book', title: 'Leadership', text: 'A weekly internal education series on identity protocols, running for more than two years; mentoring; and direct work with major identity vendors at enterprise scale.'},
] as const;

export const EARLIER = [
  {title: 'Adjunct Faculty, Computing Sciences', org: 'Texas A&M University–Corpus Christi', when: 'Fall 2021', text: 'Taught core computer science courses to more than 60 students in my final semester of graduate school; offered a full-time adjunct position at the end of the term.'},
  {title: 'Graduate & Research Assistant', org: 'Texas A&M University–Corpus Christi', when: '2020 – 2022', text: 'Machine-learning models of human behavior, neural networks for partial differential equations on HPC clusters, plus labs and recitations for core CS courses.'},
  {title: 'Web Developer', org: 'Gujarat Technological University Innovation Council', when: '2017 – 2018', text: 'Built web systems for a university platform serving more than 50,000 students.'},
];

export const PATH = [
  ['April 2022', 'Joined Meta as a new graduate, Enterprise Systems Engineer'],
  ['December 2022', 'Moved into Production Engineering'],
  ['March 2025', 'Senior Production Engineer, Identity & Access Management'],
];

const repo = (name: string) => `https://github.com/JaiminBrahmbhatt/${name}`;

/** `brief` is the one-line version for the PDF. Projects without one appear only on the site. */
export const PROJECTS: {tag: string; name: string; text: string; brief?: string; links: [string, string][]}[] = [
  {tag: 'Python, command line and MCP server', name: 'Global Entry Appointment Scanner', text: 'Watches for open Global Entry and NEXUS interview slots and alerts you by email, Slack, Discord or SMS. AI assistants can run it too, through its MCP server.', brief: 'Python tool and MCP server that alerts you when interview slots open.', links: [['GitHub', repo('Global-Entry-Appointment-Scanner')], ['PyPI', 'https://pypi.org/project/global-entry-scanner/']]},
  {tag: 'Community catalog', name: 'Muse Custom Connectors Catalog', text: 'A public, searchable catalog of community connector recipes for Muse, with safety rules and automated validation. Credentials never touch chat or the repo.', brief: 'Public catalog of connector recipes, with safety rules and automated validation.', links: [['Live catalog', 'https://muse-custom-connectors.vercel.app'], ['GitHub', repo('muse-custom-connectors')]]},
  {tag: 'Next.js web app', name: 'Data-Intensive Lab', text: 'Teaches distributed systems through written chapters, hand-built interactive visualizations, quizzes and flashcards.', brief: 'Next.js app that teaches distributed systems with interactive visualizations.', links: [['GitHub', repo('data-intensive-lab')]]},
  {tag: 'Go library', name: 'insta-go-sdk', text: 'A zero-dependency Go SDK for publishing images, reels and carousels to Instagram. It handles upload containers and status polling for you.', brief: 'Zero-dependency Go SDK for publishing images, reels and carousels to Instagram.', links: [['GitHub', repo('insta-go-sdk')], ['Go docs', 'https://pkg.go.dev/github.com/JaiminBrahmbhatt/insta-go-sdk']]},
  {tag: 'Go terminal app', name: 'Instagram Post Creator', text: 'Composes, schedules and publishes Instagram carousels from the terminal, with a second command-line version for scripts and AI agents.', links: [['GitHub', repo('Instagram_Post_Creator_TUI')]]},
  {tag: 'JavaScript web app', name: 'Tabi Tango', text: 'Japanese travel flashcards: 65 phrases, with spaced repetition that brings each one back just before you forget it.', links: [['Open the app', 'https://tabitango.netlify.app/'], ['GitHub', repo('tabi-tango')]]},
  {tag: 'Open source contribution', name: 'slack-go contributions', text: 'Contributions to the widely used Go client for the Slack API, merged and shipped in a tagged release.', brief: 'Merged into the widely used Go client for the Slack API and shipped in a tagged release.', links: [['slack-go/slack', 'https://github.com/slack-go/slack']]},
  {tag: 'Award, 2017', name: 'Android development', text: 'Google India Challenge Scholarship recipient, for an Android application used at scale.', brief: 'Google India Challenge Scholarship (2017), for an Android application used at scale.', links: []},
];

/** An entry with a title is a paper; one with only text is a note about the papers. */
export const PUBLICATIONS: {title?: string; venue?: string; link?: string; linkText?: string; text?: string}[] = [
  {title: 'A Conceptual Framework for a Blockchain-based Tax Payment Financial Service', venue: 'IEEE CSCI 2021', link: 'https://doi.org/10.1109/CSCI54926.2021.00296', linkText: 'doi:10.1109/CSCI54926.2021.00296'},
  {text: 'Peer-reviewed IEEE work on smart energy systems, ISEEIE 2022. The two papers have been cited 13 times as of May 2026, including by Indonesia’s Directorate General of Taxes and a research group at Kaunas University of Technology.'},
];

export const EDUCATION = [
  {degree: 'M.S. in Computer Science', school: 'Texas A&M University–Corpus Christi', year: '2021'},
  {degree: 'B.E. in Computer Engineering', school: 'Gujarat Technological University', year: '2019'},
];

export const SKILLS: [string, string[]][] = [
  ['Identity & security', ['Identity & access management', 'Access governance', 'Active Directory & directory services', 'PKI & certificate lifecycle', 'FIDO2 & certificate-based auth', 'SSO & SaaS identity', 'AI agent identity']],
  ['Engineering', ['Production engineering & reliability']],
  ['Languages', ['Go', 'Python', 'Java', 'C++', 'SQL', 'JavaScript']],
];

/** What a visitor might be hiring for, and the entries above that speak to it. */
export const NEEDS: [string, string[]][] = [
  ['An identity platform', ['Access governance', 'Directory engineering', 'Access hygiene']],
  ['Security response', ['Identity containment', 'Certificate infrastructure', 'AI in identity security']],
  ['AI agent governance', ['AI in identity security', 'Access hygiene', 'Global Entry Appointment Scanner']],
  ['Passwordless sign-in', ['Phishing-resistant auth', 'Certificate infrastructure']],
  ['Someone who teaches', ['Leadership', 'Adjunct Faculty, Computing Sciences', 'Data-Intensive Lab']],
];
