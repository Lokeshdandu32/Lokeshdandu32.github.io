// ─────────────────────────────────────────────────────────────
//  ALL YOUR SITE CONTENT LIVES HERE.
//  Edit this file to update the website — no other file needs changes.
//  Empty values ('' or []) automatically hide that item/section.
// ─────────────────────────────────────────────────────────────

const profile = {
  name: 'Dandu Ramaiah Gari Lokesh',
  shortName: 'Lokesh Dandu',
  initials: 'LD',
  title: 'Software Engineer',
  tagline: 'I build fast, clean and reliable web applications with Angular and React.',
  location: 'Hyderabad, India',
  languages: ['English', 'Telugu'],
  availableForFreelance: true,

  // Put your photo in the /public folder (e.g. public/photo.jpg) and set: photo: 'photo.jpg'
  photo: '',

  // Put your résumé PDF in /public (e.g. public/resume.pdf) and set: resume: 'resume.pdf'
  resume: '',

  bio: [
    "I'm a Software Engineer at CBRE South Asia, based in Hyderabad, where I build and maintain enterprise web applications used by real-estate professionals. My work sits at the frontend: turning complex data and business requirements into interfaces that are clear, fast and easy to use.",
    'I work mainly with Angular, React and modern JavaScript, and I use JMESPath to query and reshape complex JSON data. I care about clean code, careful debugging and features that hold up in production.',
    "Outside my full-time role, I'm open to freelance projects, whether that's building a new web app, improving an existing one or fixing the bugs that keep coming back.",
  ],

  skills: [
    { name: 'Angular', note: 'Components, NgRx/NGXS state, routing, enterprise apps' },
    { name: 'React JS', note: 'Hooks, component design, single-page apps' },
    { name: 'JavaScript', note: 'ES6+, async patterns, DOM, browser APIs' },
    { name: 'JMESPath', note: 'Querying and transforming complex JSON data' },
  ],

  services: [
    {
      title: 'Web application development',
      text: 'New single-page apps in Angular or React, from first screen to deployment.',
    },
    {
      title: 'Frontend fixes & enhancements',
      text: 'Debugging tricky issues, adding features and improving existing codebases.',
    },
    {
      title: 'Data-driven interfaces',
      text: 'Dashboards, tables and forms built on complex APIs and JSON data.',
    },
    {
      title: 'Responsive UI',
      text: 'Pages and components that look right on phones, tablets and desktops.',
    },
  ],

  experience: [
    {
      role: 'Software Engineer',
      company: 'CBRE South Asia Pvt Limited',
      period: 'Present',
      location: 'Hyderabad',
      points: [
        'Develop and enhance features for enterprise web applications in Angular.',
        'Work with complex record data, configuration and JSON transformations (JMESPath).',
        'Debug production issues and collaborate with cross-functional teams to ship releases.',
      ],
    },
  ],

  education: [{ degree: 'B.Tech', school: '', period: '' }],

  // Add later, e.g. { name: 'Angular Certified Developer', issuer: 'Google', year: '2026', link: '' }
  certifications: [],

  // Add later, e.g. { name: 'Portfolio site', text: 'What it does', tech: ['React'], link: '' }
  projects: [],

  contact: {
    email: 'dandulokesh37@gmail.com',
    linkedin: 'https://www.linkedin.com/in/lokesh-dandu-6b1a17185/',
    github: 'https://github.com/Lokeshdandu32',
  },
};

export default profile;
