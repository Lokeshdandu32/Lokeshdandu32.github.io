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
  tagline: 'I build fast, clean and reliable web applications with Angular, React and TypeScript.',
  location: 'Hyderabad, India',
  timezone: 'IST (UTC+5:30)',
  languages: ['English', 'Telugu'],
  availableForFreelance: true,

  // Used to show "X+ years of experience" automatically. Format: YYYY-MM-DD
  careerStart: '2021-11-08',

  // Put your photo in the /public folder (e.g. public/photo.jpg) and set: photo: 'photo.jpg'
  photo: '',

  // Put your résumé PDF in /public (e.g. public/resume.pdf) and set: resume: 'resume.pdf'
  resume: '',

  bio: [
    "I'm a Software Engineer at CBRE South Asia in Hyderabad, where I've been building and maintaining enterprise web applications for real-estate professionals since November 2021. My work sits at the frontend: turning complex data and business requirements into interfaces that are clear, fast and easy to use.",
    'I work mainly with Angular, React and TypeScript, use RxJS and NGXS/NgRx for state, and use JMESPath to query and reshape complex JSON data. I care about clean code, careful debugging and features that hold up in production.',
    "Outside my full-time role, I take on freelance projects, whether that's building a new web app, improving an existing one or fixing the bugs that keep coming back.",
  ],

  // Grouped skills: each group becomes one card.
  skills: [
    { group: 'Frameworks', items: ['Angular', 'React JS'] },
    { group: 'Languages', items: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3 / SCSS'] },
    { group: 'State & data', items: ['RxJS', 'NGXS / NgRx', 'REST APIs', 'JMESPath'] },
    { group: 'Tools & quality', items: ['Git', 'Jasmine (unit testing)', 'Responsive design', 'Debugging'] },
  ],

  services: [
    {
      title: 'Web application development',
      text: 'New single-page apps in Angular or React with TypeScript, from first screen to deployment.',
    },
    {
      title: 'Frontend fixes & enhancements',
      text: 'Debugging tricky issues, adding features and improving existing Angular/React codebases.',
    },
    {
      title: 'Data-driven interfaces',
      text: 'Dashboards, tables and forms built on REST APIs and complex JSON data.',
    },
    {
      title: 'Responsive UI & landing pages',
      text: 'Pages and components that look right on phones, tablets and desktops.',
    },
  ],

  // What a client can expect when hiring you. Shown in the "Working with me" section.
  freelance: {
    highlights: [
      { label: 'Response time', value: 'Within 24 hours' },
      { label: 'Small fixes', value: '1–3 days' },
      { label: 'New apps / features', value: '1–4 weeks' },
      { label: 'Engagement', value: 'Fixed price or hourly' },
    ],
    process: [
      { title: 'Discuss', text: 'A short call or chat to understand what you need, your timeline and budget.' },
      { title: 'Plan & quote', text: 'A clear scope, timeline and price, agreed before any work starts.' },
      { title: 'Build', text: 'Regular progress updates and a preview link so you can see the work as it grows.' },
      { title: 'Deliver & support', text: 'Clean, documented code handed over, plus free fixes for bugs found after delivery.' },
    ],
    faq: [
      {
        q: 'Do you work with clients outside India?',
        a: "Yes. I work remotely and communicate over email, WhatsApp, Google Meet or Zoom. I'm on IST (UTC+5:30) and can overlap with European and US hours.",
      },
      {
        q: 'Can you work on my existing project?',
        a: 'Yes. Fixing bugs, adding features and upgrading existing Angular or React apps is a big part of what I do.',
      },
      {
        q: 'How do payments work?',
        a: 'For fixed-price projects, usually 50% upfront and 50% on delivery. Larger projects can be split into milestones.',
      },
      {
        q: 'Will I own the code?',
        a: 'Yes. Once the project is paid, the code is fully yours, along with access to the repository.',
      },
    ],
  },

  experience: [
    {
      role: 'Software Engineer',
      company: 'CBRE South Asia Pvt Limited',
      period: 'Nov 2021 – Present',
      location: 'Hyderabad',
      points: [
        'Develop and enhance features for enterprise web applications in Angular and TypeScript.',
        'Manage application state with NGXS/RxJS and integrate REST APIs across multiple modules.',
        'Work with complex record data, configuration and JSON transformations (JMESPath).',
        'Debug production issues, write Jasmine unit tests and collaborate with cross-functional teams to ship releases.',
      ],
    },
  ],

  education: [
    {
      degree: 'B.Tech',
      school: 'Adi Shankar College of Engineering and Technology',
      period: '2021',
    },
  ],

  // Add later, e.g. { name: 'Angular Certified Developer', issuer: 'Google', year: '2026', link: '' }
  certifications: [],

  // Add more, e.g. { name: 'App name', text: 'What it does', tech: ['React'], link: 'live URL', code: 'GitHub URL' }
  projects: [
    {
      name: 'Personal portfolio website',
      text: 'This site: a fast, responsive single-page portfolio with a contact form, deployed automatically to GitHub Pages with GitHub Actions.',
      tech: ['React', 'Vite', 'CSS', 'GitHub Actions'],
      link: 'https://lokeshdandu32.github.io/',
      code: 'https://github.com/Lokeshdandu32/Lokeshdandu32.github.io',
    },
  ],

  contact: {
    email: 'dandulokesh37@gmail.com',
    // Phone with country code, digits only. Used for the call and WhatsApp buttons.
    phone: '916281590145',
    phoneDisplay: '+91 62815 90145',
    linkedin: 'https://www.linkedin.com/in/lokesh-dandu-6b1a17185/',
    github: 'https://github.com/Lokeshdandu32',
    // The contact form sends messages straight to `email` above, without opening any mail app.
    // It works with no key (via FormSubmit): the FIRST message sends you a one-time
    // "Activate form" email; click the link in it and every later message arrives normally.
    // Optional: paste a free https://web3forms.com access key here to use Web3Forms instead.
    web3formsKey: '',
  },
};

export default profile;
