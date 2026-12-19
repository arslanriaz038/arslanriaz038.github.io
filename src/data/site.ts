// Single source of content for the site.
// Every fact here comes from Arslan's resume (Dec 2026). Do not add claims
// that are not in the resume. Fields marked TODO are waiting on Arslan.

export const profile = {
  name: 'Muhammad Arslan Riaz',
  shortName: 'Arslan Riaz',
  role: 'Senior Flutter Developer',
  roleLong: 'Mobile Applications Developer · Flutter, Android & iOS',
  location: 'Lahore, Pakistan',
  availability: 'Open to remote and Lahore-based roles',
  email: 'arslanriaz32@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arslanriaz32/',
  github: 'https://github.com/arslanriaz038',
  // Resume PDF served from public/. Replace that file to update the CV everywhere.
  resume: 'Muhammad-Arslan-Riaz-CV.pdf',
  tagline: 'I turn ideas into beautifully crafted, production-ready applications that people can actually use.',
  summary:
    'Senior Flutter Developer with 5+ years of experience building and shipping cross-platform iOS and Android apps, with 25+ production apps delivered across marketplaces, healthcare, HRMS, e-commerce, fintech, wellness, AI and IoT. Most recently led a team of 4 Flutter developers at Ähdus Technology GmbH (Germany, remote), owning architecture, code review and store releases.',
  languages: ['English (Fluent)', 'Urdu (Native)', 'Punjabi (Conversational)'],
};

export const stats = [
  { value: 5, suffix: '+', label: 'years shipping mobile apps' },
  { value: 25, suffix: '+', label: 'production apps delivered' },
  { value: 8, suffix: '+', label: 'store releases run as team lead' },
  { value: 4, suffix: '', label: 'Flutter developers led & mentored' },
];

export const industries = [
  'Marketplaces', 'Healthcare', 'HRMS', 'E-commerce', 'Fintech', 'Wellness', 'AI', 'IoT',
];

export type Screen = 'vacuul' | 'appless' | 'gasvisor' | 'solar' | 'lokichat' | 'salah';

export interface CaseStudy {
  slug: string;
  name: string;
  kicker: string;
  oneLiner: string;
  year: string;
  context: string;
  industry: string;
  accent: string; // per-project hue used on screens and case pages
  screen: Screen;
  problem: string;
  hardPart: string;
  architecture: { layer: string; detail: string }[];
  role: string[];
  stack: string[];
  outcome?: string; // only filled when the resume or Arslan states it
  platforms?: string; // only when the resume states it
  link?: { label: string; href: string };
  // Real app screens (paths under public/). When set, the phone shows the
  // first one instead of the illustration and the case page shows them all.
  shots?: { src: string; alt: string }[];
}

export const featured: CaseStudy[] = [
  {
    slug: 'vacuul',
    name: 'VACUUL',
    kicker: 'Wellness × Hardware',
    oneLiner: 'The companion app for a Swiss-designed palm-cooling wellness device.',
    year: '2024–26',
    context: 'Ähdus Technology GmbH',
    industry: 'Wellness / IoT',
    accent: '#7cc6ff',
    screen: 'vacuul',
    problem:
      'A physical wellness device needs a calm, trustworthy app that lets people control it and run sessions without thinking about the technology underneath.',
    hardPart:
      'Pairing app state with a real device: smart control and automated programs have to stay in sync with hardware that the app does not fully own.',
    architecture: [
      { layer: 'UI', detail: 'Flutter, one codebase for iOS and Android' },
      { layer: 'State', detail: 'BLoC / Cubit with Repository and Data Provider layers' },
      { layer: 'Device', detail: 'Smart device control and automated programs' },
    ],
    role: ['Developed the Flutter companion app', 'Architecture and code review as team lead'],
    stack: ['Flutter', 'Dart', 'BLoC', 'Cubit'],
    link: { label: 'vacuul.com', href: 'https://vacuul.com' },
  },
  {
    slug: 'appless',
    name: 'Appless',
    kicker: 'Digital wellbeing',
    oneLiner: 'Screen Time Detect: an app that rewards people for spending less time on their phone.',
    year: '2024–26',
    context: 'Ähdus Technology GmbH',
    industry: 'Wellness',
    accent: '#c8ff3d',
    screen: 'appless',
    platforms: 'iOS · Android',
    problem:
      'To reward people for reducing screen time, the app has to know how the phone is actually used, something Flutter cannot see on its own.',
    hardPart:
      'Bridging two completely different OS-level APIs, Android Accessibility Services and iOS Family Controls, into one Flutter app through platform channels.',
    architecture: [
      { layer: 'UI', detail: 'Flutter with BLoC / Cubit' },
      { layer: 'Bridge', detail: 'Platform channels into native Android and iOS code' },
      { layer: 'Native', detail: 'Android Accessibility Services · iOS Family Controls' },
      { layer: 'Backend', detail: 'Node.js on AWS' },
      { layer: 'Reliability', detail: 'Firebase Crashlytics' },
    ],
    role: ['Built the app', 'Native integration through platform channels'],
    stack: ['Flutter', 'Kotlin', 'iOS native', 'Platform Channels', 'Node.js', 'AWS', 'Crashlytics'],
  },
  {
    slug: 'gasvisor',
    name: 'GasVisor',
    kicker: 'IoT monitoring',
    oneLiner: 'Real-time gas cylinder level monitoring, on your phone.',
    year: '2024–26',
    context: 'Ähdus Technology GmbH',
    industry: 'IoT',
    accent: '#ff8a3d',
    screen: 'gasvisor',
    problem:
      'Running out of gas is a surprise nobody wants. Cylinder levels need to be visible at a glance, in real time.',
    hardPart:
      'Turning a stream of IoT readings into a clear, live reading on a phone screen that people can trust.',
    architecture: [
      { layer: 'UI', detail: 'Flutter, real-time level display' },
      { layer: 'State', detail: 'BLoC / Cubit' },
      { layer: 'Data', detail: 'Live IoT sensor readings' },
    ],
    role: ['Developed the Flutter app'],
    stack: ['Flutter', 'Dart', 'IoT', 'BLoC'],
  },
  {
    slug: 'smart-solar',
    name: 'Smart Solar',
    kicker: 'Energy',
    oneLiner: 'Solar monitoring that tracks how a system is performing, built on Firebase.',
    year: '2024–26',
    // Not an Ähdus project: a part-time project Arslan built for relatives (Dec 2026).
    context: 'Part-time project',
    industry: 'IoT / Energy',
    accent: '#ffd23d',
    screen: 'solar',
    problem: 'Solar owners need to know whether their system is performing, without reading raw numbers.',
    hardPart: 'Presenting system performance data clearly on a small screen.',
    architecture: [
      { layer: 'UI', detail: 'Flutter' },
      { layer: 'Backend', detail: 'Firebase' },
    ],
    role: ['Developed the Flutter app'],
    stack: ['Flutter', 'Firebase'],
    outcome: '100k+ downloads on Google Play', // stated by Arslan, Dec 2026
    link: { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.matedevelopers.smartsolar' },
    // Screenshots from the app's public Google Play listing.
    shots: [
      { src: 'work/smart-solar/01.webp', alt: 'Home: live flow between solar panels, battery, inverter, grid and home' },
      { src: 'work/smart-solar/02.webp', alt: 'Home in dark mode' },
      { src: 'work/smart-solar/03.webp', alt: 'Live chart of inverter voltage, frequency, load and PV power' },
      { src: 'work/smart-solar/04.webp', alt: 'Usage: daily solar, battery, grid and efficiency totals' },
      { src: 'work/smart-solar/05.webp', alt: 'Fault history: grid line failures and over-load errors this month' },
      { src: 'work/smart-solar/06.webp', alt: 'Notifications for temperature, grid and device status' },
      { src: 'work/smart-solar/07.webp', alt: 'Live status of every connected inverter' },
      { src: 'work/smart-solar/08.webp', alt: 'Per-device notification settings' },
    ],
  },
  {
    slug: 'lokichat',
    name: 'LokiChat',
    kicker: 'AI × Education',
    oneLiner: 'An AI-powered education app.',
    year: '2021–24',
    context: 'Renesis Tech',
    industry: 'AI / Education',
    accent: '#b28cff',
    screen: 'lokichat',
    problem: 'Learning works better as a conversation. LokiChat brings AI into an education app.',
    hardPart: 'Integrating backend services and AI features into a smooth mobile experience.',
    architecture: [
      { layer: 'UI', detail: 'Flutter' },
      { layer: 'Services', detail: 'Backend services and AI features' },
    ],
    role: ['Worked on the app', 'Integrated backend services and AI features'],
    stack: ['Flutter', 'AI integration', 'REST'],
  },
  {
    slug: 'silent-salah',
    name: 'Silent Salah',
    kicker: 'Independent product · Bitsyncr',
    oneLiner: 'Silences your phone when you walk into a mosque, and turns the sound back on when you leave.',
    year: 'Bitsyncr',
    context: 'Bitsyncr (independent)',
    industry: 'Lifestyle',
    accent: '#3dffb5',
    screen: 'salah',
    platforms: 'Android',
    problem: 'A phone ringing during prayer is a common, avoidable embarrassment. Remembering to silence it every time is not.',
    hardPart:
      'Making it work reliably without the user opening the app: geofencing, background services and Do Not Disturb have to cooperate with Android battery limits.',
    architecture: [
      { layer: 'Trigger', detail: 'Geofencing around mosques' },
      { layer: 'Runtime', detail: 'Android background services' },
      { layer: 'Action', detail: 'Do Not Disturb on enter, sound restored on exit' },
      { layer: 'Extra', detail: 'Qibla finder' },
    ],
    role: ['Built and shipped it as an independent product'],
    stack: ['Android', 'Geofencing', 'Background Services', 'DND'],
    outcome: '500+ downloads',
  },
];

// Everything else from the resume. Industry drives the filter chips.
export const otherApps: { name: string; what: string; industry: string; context: string }[] = [
  { name: 'Artx', what: 'Artist–client marketplace with service discovery and booking', industry: 'Marketplace', context: 'Renesis Tech' },
  { name: 'PayPeople', what: 'Cloud HRMS for payroll, attendance and employee management', industry: 'HRMS', context: 'Renesis Tech' },
  { name: 'Definia Hospital', what: 'Patient record management', industry: 'Healthcare', context: 'Renesis Tech' },
  { name: 'Passmore Plants', what: 'Plant marketplace and e-commerce', industry: 'E-commerce', context: 'Renesis Tech' },
  { name: 'Maximum Sales', what: 'Subscription meditation app with in-app purchases', industry: 'Wellness', context: 'Renesis Tech' },
  { name: 'Chapter Women', what: 'Subscription wellness app with in-app purchases', industry: 'Wellness', context: 'Renesis Tech' },
  { name: 'Sajent Club', what: 'Jewelry e-commerce', industry: 'E-commerce', context: '' },
  { name: 'MyNikahNow', what: 'Platform for managing Nikah ceremonies online', industry: 'Lifestyle', context: '' },
  { name: 'Fubaza', what: 'Cross-platform mobile app', industry: 'Other', context: '' },
  { name: 'Sui Dhaga', what: 'Tailor marketplace for Pakistan with COD, EasyPaisa & JazzCash (in development)', industry: 'Marketplace', context: 'Bitsyncr' },
  { name: 'Expense Tracker', what: 'Personal finance: income and expense tracking', industry: 'Fintech', context: 'Bitsyncr' },
];

export const journey = [
  {
    version: 'v2.0',
    channel: 'stable',
    title: 'Senior Mobile Application Developer · Flutter Team Lead',
    org: 'Ähdus Technology GmbH',
    where: 'Germany · Remote',
    when: 'Jun 2024 – Nov 2026',
    notes: [
      { tag: 'lead', text: 'Led and mentored 4 Flutter developers; owned technical decisions, code reviews and coding standards.' },
      { tag: 'arch', text: 'Designed the BLoC/Cubit, Repository and Data Provider architecture used across multiple client apps.' },
      { tag: 'feat', text: 'Shipped VACUUL, Appless and GasVisor.' },
      { tag: 'ship', text: 'Ran app signing, build configuration, CI/CD and 8+ production releases on Google Play and the App Store.' },
      { tag: 'fix', text: 'Resolved complex rendering, performance, API and platform-specific production issues.' },
    ],
  },
  {
    version: 'v1.0',
    channel: 'stable',
    title: 'Flutter Developer',
    org: 'Renesis Tech',
    where: 'Lahore',
    when: 'Aug 2021 – Jun 2024',
    notes: [
      { tag: 'feat', text: 'Built and maintained apps for marketplace, healthcare, HRMS, wellness and e-commerce clients: Artx, PayPeople, Definia Hospital, Passmore Plants.' },
      { tag: 'pay', text: 'Implemented payments, subscriptions and in-app purchases with Stripe, Apple Pay and Google Pay.' },
      { tag: 'ai', text: 'Worked on LokiChat, an AI-powered education app.' },
      { tag: 'api', text: 'Integrated REST and GraphQL APIs, Firebase, auth, push notifications and third-party SDKs.' },
      { tag: 'award', text: 'Employee of the Month, December 2023.' },
    ],
  },
  {
    version: 'v0.1',
    channel: 'beta',
    title: 'Android Developer (Intern)',
    org: 'Bilytica',
    where: 'Lahore',
    when: 'Mar 2021 – Jul 2021',
    notes: [{ tag: 'init', text: 'Built native Android interfaces in Java and worked on a Flutter app with REST API integration.' }],
  },
];

export const education = [
  { degree: 'Master of Computer Science', school: 'Superior University, Lahore', when: '2019 – 2021' },
  { degree: 'BS Computer Science', school: 'COMSATS University Islamabad', when: '2015 – 2018' },
];

// The "How I build" diagram, top (pixels) to bottom (servers).
export const stackLayers = [
  { id: 'ui', name: 'Interface', items: ['Flutter', 'Dart', 'Figma'] },
  { id: 'state', name: 'Architecture', items: ['BLoC', 'Cubit', 'Clean Architecture', 'Repository', 'Provider', 'GetX'] },
  { id: 'native', name: 'Native', items: ['Kotlin', 'Java', 'iOS', 'Platform Channels', 'Accessibility Services', 'Family Controls', 'Geofencing', 'Background Services'] },
  { id: 'money', name: 'Monetization', items: ['Stripe', 'Apple Pay', 'Google Pay', 'In-App Purchases', 'Subscriptions'] },
  { id: 'data', name: 'Backend & Data', items: ['REST', 'GraphQL', 'Firebase', 'Node.js', 'Express', 'AWS', 'Firestore', 'SQLite', 'MySQL'] },
  { id: 'ship', name: 'Delivery', items: ['Git', 'CI/CD', 'Codemagic', 'App Signing', 'App Store Connect', 'Play Console'] },
];
