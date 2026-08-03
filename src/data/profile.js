import logoGoogle from '../assets/logo-google.png'
import logoCoursera from '../assets/logo-coursera.png'
import logoLinkedIn from '../assets/logo-linkedin.png'
import logoDigiskills from '../assets/logo-digiskills.png'
import logoCodeAlpha from '../assets/logo-codealpha.png'
import logoDecodelabs from '../assets/logo-decodelabs.png'
import logoCssUet from '../assets/logo-css-uet.png'
import logoUetScience from '../assets/logo-uet-science.png'
import logoUet from '../assets/logo-uet.png'
import logoAspire from '../assets/logo-aspire.png'
import logoAliSchool from '../assets/logo-ali-school.png'

const LINKEDIN = 'https://www.linkedin.com/in/muhammad-ahmad-bajwa-b7594b381'

export const profile = {
  name: 'Muhammad Ahmad Bajwa',
  shortName: 'Muhammad Ahmad Bajwa',
  initials: 'MAB',
  headline: 'CS 29 at UET · Computer Scientist · Cybersecurity Enthusiast',
  roles: [
    'Computer Science Student @ UET Lahore',
    'Full Stack Engineer',
    'Cybersecurity Enthusiast',
    'C++ / C# / Node.js Developer',
  ],
  location: 'Lahore, Punjab, Pakistan',
  linkedin: LINKEDIN,
  github: 'https://github.com/muhammadahmadbajwa811-collab',
  email: 'muhammadahmadbajwa811@gmail.com',
  resume: 'resume/Muhammad-Ahmad-Bajwa-CV.pdf',
  about: [
    'I am pursuing a Bachelor\u2019s in Computer Science at the University of Engineering and Technology, Lahore, as part of the CS-29 batch of 2025\u20132029. My work sits at the intersection of full stack engineering and cybersecurity \u2014 building things that are not only functional, but built on solid fundamentals.',
    'From console games in C++ and Windows Forms desktop applications in C#, to a full recommendation platform running on Node.js, Express and MySQL, and an Arduino-based smart ambulance traffic system, I enjoy taking a project from the first sketch all the way to a working, secure build.',
    'Alongside my degree I serve as Public Relation Lead at the Cyber Security Society UET and as a member of the PR team at the UET Science Society. I have completed full stack development internships with CodeAlpha and Decodelabs, and I hold 18 licenses and certifications from Google, Coursera, LinkedIn Learning and DigiSkills.pk \u2014 plus certificates from bootcamps, masterclasses and IT competitions.',
  ],
  stats: [
    { value: '6', label: 'Shipped Projects' },
    { value: '27', label: 'Certificates & Awards' },
    { value: '2', label: 'Dev Internships' },
    { value: '2', label: 'Society Roles' },
  ],
}

export const skills = [
  {
    group: 'Languages & Markup',
    accent: '#1a7a6d',
    items: ['C++', 'C#', 'JavaScript', 'ECMAScript 6+ (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    group: 'Frontend',
    accent: '#c45c26',
    items: [
      'React.js',
      'Responsive Web Design',
      'DOM Manipulation',
      'UI Layout Design',
      'Vanilla JavaScript',
    ],
  },
  {
    group: 'Backend & Databases',
    accent: '#2a4a5c',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'MySQL',
      'SQL',
      'NoSQL',
      'Database Design (ERD & Normalization)',
    ],
  },
  {
    group: 'Engineering & Tooling',
    accent: '#1e6b8a',
    items: [
      'Full-Stack Web Development',
      'Git',
      'GitHub',
      'DevOps Foundations',
      'Web Search Techniques',
    ],
  },
  {
    group: 'Cybersecurity',
    accent: '#0c6b58',
    items: ['Cybersecurity Foundations', 'Security Risk Management', 'Security Frameworks & Controls'],
  },
  {
    group: 'Computer Science Fundamentals',
    accent: '#b8860b',
    items: ['Object-Oriented Programming', 'Data Structures', 'Digital Logic Design', 'Problem Solving'],
  },
  {
    group: 'Business & Professional',
    accent: '#a8483a',
    items: ['Digital Marketing', 'E-Commerce Management', 'Public Relations'],
  },
]

export const skillCloud = [
  'C++',
  'C#',
  'Node.js',
  'React',
  'MySQL',
  'JavaScript',
  'Express',
  'REST APIs',
  'HTML5',
  'CSS3',
  'NoSQL',
  'Git',
  'DevOps',
  'OOP',
  'Cybersecurity',
  'Digital Logic Design',
]

export const experience = [
  {
    role: 'Public Relation Lead',
    company: 'Cyber Security Society, UET Lahore',
    period: 'Jun 2026 \u2014 Present',
    type: 'Leadership \u00b7 On-site',
    accent: '#0c6b58',
    logo: logoCssUet,
    points: [
      'Lead public relations for a society established in collaboration with the National Centre for Cyber Security (NCCS) and KICS.',
      'Drive outreach, communications and community engagement for cybersecurity awareness events on campus.',
      'Coordinate with the technical team to promote hands-on security workshops for students.',
    ],
  },
  {
    role: 'Member \u2014 Public Relations Team',
    company: 'UET Science Society',
    period: 'Mar 2026 \u2014 Present',
    type: 'Society \u00b7 On-site',
    accent: '#b8860b',
    logo: logoUetScience,
    points: [
      'Serve on the PR team of one of the largest student science societies at UET Lahore.',
      'Support outreach and promotion for science events, competitions and student activities.',
      'Collaborate with fellow members to grow engagement across the student community.',
    ],
  },
  {
    role: 'Full Stack Engineer \u2014 Virtual Internship',
    company: 'Decodelabs',
    period: 'May 2026 \u2014 Jun 2026',
    type: 'Internship \u00b7 Remote',
    accent: '#2a4a5c',
    logo: logoDecodelabs,
    points: [
      'Completed the one-month DecodeLabs Virtual Internship Program in Full Stack Development (May 28 \u2014 Jun 28, 2026).',
      'Worked on practical projects solving real-world problems across the frontend and backend.',
      'Recognised for dedication, consistency and hands-on problem-solving across collaborative tasks.',
    ],
  },
  {
    role: 'Full Stack Engineer \u2014 Internship',
    company: 'CodeAlpha',
    period: 'Apr 2026',
    type: 'Internship \u00b7 Remote',
    accent: '#1a7a6d',
    logo: logoCodeAlpha,
    points: [
      'Completed the CodeAlpha Virtual Internship Program in Full Stack Development (Apr 1 \u2014 Apr 30, 2026).',
      'Built LUXE STORE, a fully deployed e-commerce platform, as the flagship internship task.',
      'Earned a Letter of Recommendation from the CEO for analytical skills and productivity.',
    ],
  },
]

export const projects = [
  {
    id: 'cineverdex',
    title: 'CineVerdex',
    tag: 'Database Systems \u00b7 Team Project',
    year: '2026',
    accent: '#a8483a',
    summary:
      'A movie recommendation platform that serves every user a personalised movie pick each day based on their favourite genres, wrapped in a full cinematic browsing experience.',
    overview:
      'For my Database Systems project, my team and I built CineVerdex \u2014 a movie recommendation platform where you get a personalised movie pick every single day based on your favourite genres, plus a full cinematic browsing experience around it. The recommendation engine runs on a daily cron job that matches users to movies by genre interest. We designed the database from scratch (ERDs, normalisation, relational integrity) and built secure REST APIs with Express \u2014 no frontend frameworks, just fundamentals done right.',
    details: [
      'Daily personalised movie recommendations driven by a cron job matching users to titles by genre interest.',
      'Sign-up with genre preference selection, plus browse with search, filters and sorting.',
      'Watchlist statuses: Planning, Watching, Completed and Dropped.',
      'Star ratings and reviews with spoiler tags, plus notifications for each daily pick.',
      'Badge rewards for engagement and a full admin panel to manage the platform.',
      'Database designed from scratch \u2014 ERDs, normalisation and relational integrity.',
      'Secure REST APIs with Node.js and Express; vanilla JavaScript on the frontend.',
    ],
    learnings: [
      'Designing a real relational schema end to end.',
      'Building secure APIs and wiring a recommendation workflow.',
      'Seeing how cron jobs, user preferences and content catalogues fit together.',
    ],
    credits: {
      supervisor: 'Mam Maimoona',
      teammates: ['Tayyab Amin', 'Hafiza Sana Shoukat'],
      org: 'Department of Computer Science \u00b7 UET Lahore',
    },
    stack: ['Node.js', 'Express', 'MySQL', 'Vanilla JS', 'Cron'],
    github: 'https://github.com/muhammadahmadbajwa811-collab/CineVerdex',
    linkedin:
      'https://www.linkedin.com/posts/muhammad-ahmad-bajwa-b7594b381_databasesystems-fullstackdevelopment-nodejs-activity-7481725571434196992-JbcM',
    videoEmbedId: '7481725571434196992',
    documents: [
      {
        title: 'Database Normalization Report',
        description: 'Full write-up of the CineVerdex schema design and normalisation process.',
        file: 'projects/cineverdex/CineVerdex-Database-Normalization-Report.pdf',
      },
      {
        title: 'Full Final ERD',
        description: 'Complete entity-relationship diagram for the CineVerdex database.',
        file: 'projects/cineverdex/Full-Final-ERD.pdf',
      },
    ],
  },
  {
    id: 'ambunova',
    title: 'AmbuNova',
    tag: 'Digital Logic Design \u00b7 Team Project',
    year: '2026',
    accent: '#1e6b8a',
    summary:
      'A smart ambulance traffic management system built as a working hardware prototype, designed to clear a path for emergency vehicles by intelligently controlling traffic signals.',
    overview:
      'AmbuNova is a smart ambulance traffic management system built as a working hardware prototype for Digital Logic Design. The system is designed to clear a path for emergency vehicles by intelligently controlling traffic signals. It combines classroom logic design with real Arduino-driven hardware, and was selected for public display at the CS UET Lahore Project Exhibition 2026.',
    details: [
      'Arduino-driven prototype combining digital logic design with real hardware components.',
      'Traffic-signal control logic focused on clearing a path for emergency vehicles.',
      'Built with a six-member team under the supervision of Sir Muzaffar Ali Khan.',
      'Selected for public display at the CS UET Lahore Project Exhibition 2026.',
      'Bridges classroom theory in Digital Logic Design with a hands-on engineering build.',
    ],
    learnings: [
      'Translating digital logic concepts into a physical prototype.',
      'Working as a hardware team under exhibition deadlines.',
      'Presenting an engineering project to faculty and peers.',
    ],
    credits: {
      supervisor: 'Sir Muzaffar Ali Khan',
      teammates: [],
      org: 'Department of Computer Science \u00b7 UET Lahore',
    },
    stack: ['Arduino', 'Digital Logic Design', 'Embedded Hardware', 'Circuit Prototyping'],
    github: null,
    linkedin:
      'https://www.linkedin.com/posts/muhammad-ahmad-bajwa-b7594b381_uetlahore-departmentofcomputerscience-activity-7468706325296865280-vTjj',
    videoEmbedId: '7468706325296865280',
  },
  {
    id: 'luxe-store',
    title: 'LUXE STORE',
    tag: 'CodeAlpha Internship \u00b7 Full Stack E-Commerce',
    year: '2026',
    accent: '#c45c26',
    summary:
      'A complete professional e-commerce platform built from scratch as my CodeAlpha internship task \u2014 fully deployed and live on the internet, with a custom dark luxury theme.',
    overview:
      'LUXE STORE is a complete professional e-commerce platform built from scratch as my CodeAlpha internship task. It is fully deployed and publicly accessible, with a custom dark luxury theme, JWT-secured authentication, a six-table MySQL schema, and a live REST API connecting frontend and backend across Netlify, Render and cloud MySQL hosting.',
    details: [
      'User registration and login secured with JWT authentication and Bcrypt password hashing.',
      'User dashboard with order history.',
      'Full shopping cart: add, remove and update quantity.',
      'Complete order processing and checkout flow.',
      'Product listings with search, filter and sort.',
      'Fully responsive layout for mobile and desktop.',
      'Six-table MySQL schema: users, products, categories, cart, orders, order_items.',
      'Frontend hosted on Netlify; Express REST API on Render; cloud-hosted MySQL database.',
    ],
    learnings: [
      'Building a complete REST API from scratch.',
      'Database design with foreign keys and transactions.',
      'Secure authentication with JWT tokens.',
      'Connecting a frontend to a live backend.',
      'Deploying a full stack app and debugging real-world CORS, MySQL and hosting issues.',
    ],
    credits: {
      supervisor: null,
      teammates: [],
      org: 'CodeAlpha \u00b7 Full Stack Development Internship',
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'MySQL', 'JWT', 'Bcrypt'],
    github: 'https://github.com/muhammadahmadbajwa811-collab/ecommerce',
    liveUrl: 'https://luxe-store.vercel.app/',
    linkedin:
      'https://www.linkedin.com/posts/muhammad-ahmad-bajwa-b7594b381_webdevelopment-fullstack-nodejs-activity-7455312153248587777-W1ZD',
    videoEmbedId: '7455312153248587777',
  },
  {
    id: 'mab-cricket-zone',
    title: 'MAB Cricket Zone',
    tag: 'Object-Oriented Programming',
    year: '2026',
    accent: '#1a7a6d',
    summary:
      'A Windows Forms desktop application built in C# for my Object-Oriented Programming coursework, applying core OOP design to a cricket shop management experience.',
    overview:
      'MAB Cricket Zone is a Windows Forms desktop application developed in C# for my Object-Oriented Programming course. It is an enhanced version of my earlier Programming Fundamentals console-based Cricket Shop Management System, redesigned into a complete graphical desktop application using Windows Forms and OOP principles, with MySQL database integration.',
    details: [
      'User authentication and role management.',
      'Product management for a cricket shop catalogue.',
      'Shopping cart functionality and order processing.',
      'User management module for administrative workflows.',
      'Database integration with MySQL.',
      'Secure, structured Windows Forms interface.',
      'Applied encapsulation, abstraction, inheritance and polymorphism throughout the design.',
    ],
    learnings: [
      'How OOP principles turn a console project into a real desktop solution.',
      'Event-driven UI architecture with Windows Forms.',
      'Connecting a .NET desktop app to MySQL.',
    ],
    credits: {
      supervisor: "Ma'am Nimra Akram",
      teammates: [],
      org: 'Department of Computer Science \u00b7 UET Lahore',
    },
    stack: ['C#', '.NET', 'Windows Forms', 'MySQL', 'OOP'],
    github: 'https://github.com/muhammadahmadbajwa811-collab/OOP-Project-MABCricketZone',
    linkedin:
      'https://www.linkedin.com/posts/muhammad-ahmad-bajwa-b7594b381_mabcricketzone-oop-csharp-activity-7475877292989280256-HQLk',
    videoEmbedId: '7475877292989280256',
  },
  {
    id: 'spaze-maze-shooter',
    title: 'Spaze Maze Shooter',
    tag: 'Programming Fundamentals',
    year: '2026',
    accent: '#2a4a5c',
    summary:
      'A console-based 2D action maze game written in C++, combining maze navigation with real-time shooting mechanics across progressively harder levels.',
    overview:
      'Spaze Maze Shooter is a console-based 2D action maze game developed in C++ as part of my Programming Fundamentals coursework. The project integrates maze navigation with shooting mechanics, requiring the player to move through levels, engage enemies and progress through increasingly challenging stages \u2014 all inside a clean interactive console interface.',
    details: [
      'Real-time keyboard input handling using Windows console functions.',
      'Enemy movement and shooting behaviour.',
      'Health and scoring systems with level-based progression.',
      'Implements functions, arrays, loops, conditionals and structured game logic.',
      'Strategic maze navigation combined with combat mechanics.',
    ],
    learnings: [
      'Strengthened problem-solving and logic building.',
      'Hands-on application of programming fundamentals to a complete game loop.',
      'Experience structuring a non-trivial console application.',
    ],
    credits: {
      supervisor: 'Muhammad Waseem',
      teammates: [],
      org: 'Department of Computer Science \u00b7 UET Lahore',
      thanks: 'TA iLsa Javaid',
    },
    stack: ['C++', 'Console Graphics', 'Game Logic', 'Windows API'],
    github: 'https://github.com/muhammadahmadbajwa811-collab/Space-Maze-Shooter',
    linkedin:
      'https://www.linkedin.com/posts/muhammad-ahmad-bajwa-b7594b381_cplusplus-programmingfundamentals-gamedevelopment-activity-7421539803185426432-33ge',
    videoEmbedId: '7421539803185426432',
  },
  {
    id: 'cs-department-website',
    title: 'CS Department Website \u2014 UET Lahore',
    tag: 'AICT Lab Project',
    year: '2026',
    accent: '#0c6b58',
    summary:
      'An introductory website for the Department of Computer Science at UET Lahore, designed to highlight the vision, scope and impact of Computer Science.',
    overview:
      'An introductory website for the Department of Computer Science at UET Lahore, built for AICT Lab. The site highlights the vision, scope and impact of Computer Science while presenting departmental information in a clear, engaging layout \u2014 from AI and cybersecurity to the broader role of computing in society.',
    details: [
      'Presents departmental information in a clear, engaging and structured layout.',
      'Hand-written semantic HTML and CSS with a focus on readability and hierarchy.',
      'Communicates the vision and real-world impact of Computer Science.',
      'Built as a collaborative group project in the first year of the programme.',
    ],
    learnings: [
      'Structuring multi-section academic content for the web.',
      'Collaboration on a frontend group project.',
      'Presenting departmental messaging with clean HTML and CSS.',
    ],
    credits: {
      supervisor: 'Ashir Kamal',
      teammates: ['Syed Fahad', 'Dur E Nayab'],
      org: 'Department of Computer Science \u00b7 UET Lahore',
    },
    stack: ['HTML5', 'CSS3', 'Responsive Layout'],
    github: null,
    linkedin:
      'https://www.linkedin.com/posts/muhammad-ahmad-bajwa-b7594b381_aictlab-uetlahore-computerscience-activity-7423240214719967232-3-sb',
    videoEmbedId: '7423240214719967232',
  },
]

export function getProjectById(id) {
  return projects.find((project) => project.id === id)
}

export const certifications = [
  // ---- Coursera (Google + Coursera Project Network) ----
  {
    title: 'Foundations of Cybersecurity',
    issuer: 'Google',
    platform: 'Coursera',
    category: 'Coursera',
    issued: 'Jul 14, 2026',
    accent: '#0c6b58',
    logo: logoGoogle,
    image: 'certs/google-01.png',
    credentialId: 'ONG89DKHK87E',
    note: 'Course 1 of 8 in the Google Cybersecurity Professional Certificate. Covers the CISSP eight security domains, the CIA triad, and common security frameworks and controls.',
    credentialUrl: 'https://coursera.org/verify/ONG89DKHK87E',
  },
  {
    title: 'Play It Safe: Manage Security Risks',
    issuer: 'Google',
    platform: 'Coursera',
    category: 'Coursera',
    issued: 'Jul 24, 2026',
    accent: '#0c6b58',
    logo: logoGoogle,
    image: 'certs/google-02.png',
    credentialId: 'K5RXIGDVJB2G',
    note: 'Course 2 of 8 in the Google Cybersecurity Professional Certificate. Focuses on security frameworks, risk management, SIEM tools and incident response playbooks.',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/records/K5RXIGDVJB2G',
  },
  {
    title: 'Build a Free Website with WordPress',
    issuer: 'Coursera',
    platform: 'Coursera Project Network',
    category: 'Coursera',
    issued: 'Jul 29, 2026',
    accent: '#1e6b8a',
    logo: logoCoursera,
    image: 'certs/coursera-01.png',
    credentialId: '4MBZ6J2WZO62',
    note: 'Guided project on standing up a live WordPress site \u2014 configuring the CMS, adding pages and publishing a working web presence.',
    credentialUrl: 'https://coursera.org/verify/4MBZ6J2WZO62',
  },

  // ---- LinkedIn Learning ----
  {
    title: 'Become a Full-Stack Web Developer',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 24, 2026',
    accent: '#2a4a5c',
    logo: logoLinkedIn,
    image: 'certs/linkedin-01.png',
    note: 'Complete learning path \u2014 105 hours 27 minutes of coursework spanning the entire web stack, from frontend interfaces through servers, databases and deployment.',
    credentialId: 'e2f12604ad602a6b044041896060813b6133fdcb11fa4ae39ec3e12f2d7c99aa',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/e2f12604ad602a6b044041896060813b6133fdcb11fa4ae39ec3e12f2d7c99aa',
  },
  {
    title: 'DevOps Foundations',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 24, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-02.png',
    note: 'DevOps culture and practice \u2014 continuous integration and delivery, automation, monitoring and collaboration. CompTIA and PMI continuing-education accredited.',
    credentialId: '0a770a307c2f7ea286d9b7638e8caee2a73c7b2fe7cac784af405c84cf67a53d',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/0a770a307c2f7ea286d9b7638e8caee2a73c7b2fe7cac784af405c84cf67a53d',
  },
  {
    title: 'Learning REST APIs',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 24, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-04.png',
    note: 'REST architecture, resource design, HTTP verbs and status codes, authentication and consuming APIs.',
    credentialId: '2c151a5c966a1185aea569588bc37de41277be79273638a8537b4c3d67092898',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/2c151a5c966a1185aea569588bc37de41277be79273638a8537b4c3d67092898',
  },
  {
    title: 'NoSQL Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 23, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-05.png',
    note: 'Non-relational data modelling \u2014 document, key-value, column and graph stores, and when to choose each.',
    credentialId: '2b5fa54519c90a115dd2c252c599bddb42575001b26896ba67d99fdc872a95f8',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/2b5fa54519c90a115dd2c252c599bddb42575001b26896ba67d99fdc872a95f8',
  },
  {
    title: 'SQL Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 23, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-06.png',
    note: 'Relational querying \u2014 joins, aggregation, subqueries, schema design and data manipulation. NASBA continuing-education accredited.',
    credentialId: 'efa6d502b3449474712d1a8de0c85cacc49e3901a97f5a540d80728e2157586c',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/efa6d502b3449474712d1a8de0c85cacc49e3901a97f5a540d80728e2157586c',
  },
  {
    title: 'Node.js Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 22, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-07.png',
    note: 'Server-side JavaScript with Node.js \u2014 modules, the event loop, streams, file system access and npm tooling.',
    credentialId: '5091c0465041ce99c129eec6d3f1dceaf672e3ceb23d8fa923707cba9c7b84bd',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/5091c0465041ce99c129eec6d3f1dceaf672e3ceb23d8fa923707cba9c7b84bd',
  },
  {
    title: 'React Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 21, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-08.png',
    note: 'Component-based UI development with React \u2014 JSX, props, state, hooks and composition patterns.',
    credentialId: 'e3a729d6094c5d8b42e432b31537d670b0dfb1fe1b6ee439c8108408b4fdeb3c',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/e3a729d6094c5d8b42e432b31537d670b0dfb1fe1b6ee439c8108408b4fdeb3c',
  },
  {
    title: 'Git Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 21, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-09.png',
    note: 'Version control workflows \u2014 commits, branching, merging, rebasing, remotes and conflict resolution.',
    credentialId: '4417680882b60fc1f187070a91196259b235eea7de6f7888e332fe038032f1b6',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/4417680882b60fc1f187070a91196259b235eea7de6f7888e332fe038032f1b6',
  },
  {
    title: 'Learning ECMAScript 6+ (ES6+)',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 20, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-10.png',
    note: 'Modern JavaScript syntax and features \u2014 let/const, arrow functions, destructuring, modules, promises and async/await.',
    credentialId: '52dc13abd07a9d5d71b84f778cd1a96adc5f3e5b7bf04fd1af0d8010a4e2dc2b',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/52dc13abd07a9d5d71b84f778cd1a96adc5f3e5b7bf04fd1af0d8010a4e2dc2b',
  },
  {
    title: 'Search Techniques for Web Developers',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 18, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-11.png',
    note: 'Research strategies for developers \u2014 targeted queries, evaluating sources and finding reliable technical answers fast.',
    credentialId: '09f1e2a2b3fcbde5f77ecdfff6e16d236b24f9fe63ae1171008f5b38bf3bbb74',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/09f1e2a2b3fcbde5f77ecdfff6e16d236b24f9fe63ae1171008f5b38bf3bbb74',
  },
  {
    title: 'HTML Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 17, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-12.png',
    note: 'Semantic HTML5 document structure, forms, media embedding and accessible markup practices.',
    credentialId: '7c4e037ce2f5b5ff3e1fc32b448a523d6eabfbb69a86f9e52eaf6205e573db11',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/7c4e037ce2f5b5ff3e1fc32b448a523d6eabfbb69a86f9e52eaf6205e573db11',
  },
  {
    title: 'JavaScript Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 16, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-13.png',
    note: 'Core JavaScript language fundamentals \u2014 types, functions, objects, the DOM and event-driven programming. 6 hours 14 minutes.',
    credentialId: '82d0e4532fb2acd478d0bd20fba73de61541b756d668815dcb511611278efc9f',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/82d0e4532fb2acd478d0bd20fba73de61541b756d668815dcb511611278efc9f',
  },
  {
    title: 'CSS Essential Training (2023)',
    issuer: 'LinkedIn Learning',
    category: 'LinkedIn',
    issued: 'Jul 15, 2026',
    accent: '#1a7a6d',
    logo: logoLinkedIn,
    image: 'certs/linkedin-14.png',
    note: 'In-depth training on modern cascading stylesheets \u2014 layout, the cascade, specificity and responsive styling techniques. 5 hours 26 minutes.',
    credentialId: '2f2ed66f716e239044fd102be713b2c8bab8cf36daad003e8b948882352f73ae',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/2f2ed66f716e239044fd102be713b2c8bab8cf36daad003e8b948882352f73ae',
  },

  // ---- DigiSkills.pk ----
  {
    title: 'Digital Marketing',
    issuer: 'DigiSkills.pk',
    platform: 'Ministry of IT & Telecom',
    category: 'DigiSkills',
    issued: 'Jul 20, 2026',
    accent: '#a8483a',
    logo: logoDigiskills,
    image: 'certs/digiskills-01.png',
    credentialId: 'H39HEJSMK',
    note: 'DigiSkills Training Program (DSTP 3.0, Batch 03, Apr\u2013Jul 2026) \u2014 social media strategy, content marketing, SEO basics and campaign measurement.',
    credentialUrl: 'https://digiskills.pk/verify',
  },
  {
    title: 'E-Commerce Management',
    issuer: 'DigiSkills.pk',
    platform: 'Ministry of IT & Telecom',
    category: 'DigiSkills',
    issued: 'Jul 20, 2026',
    accent: '#a8483a',
    logo: logoDigiskills,
    image: 'certs/digiskills-02.png',
    credentialId: 'S8D5NKCMK',
    note: 'DigiSkills Training Program (DSTP 3.0, Batch 03, Apr\u2013Jul 2026) \u2014 running an online store end to end: marketplaces, listings, fulfilment and customers.',
    credentialUrl: 'https://digiskills.pk/verify',
  },

  // ---- Internships ----
  {
    title: 'Full Stack Development Virtual Internship',
    issuer: 'Decodelabs',
    category: 'Internships',
    issued: 'Jun 29, 2026',
    accent: '#c45c26',
    logo: logoDecodelabs,
    image: 'certs/internship-01.png',
    credentialId: 'FSD062996',
    note: 'Certificate of completion for the DecodeLabs Virtual Internship Program in Full Stack Development (May 28 \u2014 Jun 28, 2026), a global internship credential.',
    credentialUrl:
      'https://www.linkedin.com/posts/muhammad-ahmad-bajwa-b7594b381_alhamdulillah-decodelabs-virtualinternship-activity-7480665670481924097-Gyy-',
  },
  {
    title: 'Full Stack Development Internship',
    issuer: 'CodeAlpha',
    category: 'Internships',
    issued: 'May 1, 2026',
    accent: '#c45c26',
    logo: logoCodeAlpha,
    image: 'certs/internship-02.png',
    credentialId: 'CA/DF1/41581',
    note: 'Certificate of completion for the CodeAlpha Virtual Internship Program in Full Stack Development (Apr 1 \u2014 Apr 30, 2026).',
    credentialUrl:
      'https://www.linkedin.com/posts/muhammad-ahmad-bajwa-b7594b381_codealpha-fullstackdevelopment-webdevelopment-activity-7462123162462289920-Qpes',
  },
  {
    title: 'Letter of Recommendation',
    issuer: 'CodeAlpha',
    category: 'Internships',
    issued: 'May 1, 2026',
    accent: '#c45c26',
    logo: logoCodeAlpha,
    image: 'certs/internship-03.png',
    credentialId: 'CA/DF1/41581',
    note: 'Recommendation from the CodeAlpha Founder & CEO recognising excellent analytical skills, adaptability to emerging technologies and a high level of productivity.',
  },

  // ---- Bootcamps, masterclasses & competitions ----
  {
    title: 'DEV WEEKEND \u2014 Participation',
    issuer: 'AWS Student Builder Group, QAU Islamabad',
    category: 'Events',
    issued: '2026',
    accent: '#b8860b',
    image: 'certs/extra-01.png',
    note: 'Recognition of active participation in DEV WEEKEND, organised by the AWS Student Builder Group at Quaid-i-Azam University Islamabad.',
  },
  {
    title: "AI Boot Camp '26",
    issuer: 'IMAC \u00b7 UET Lahore',
    category: 'Events',
    issued: 'Jul 12, 2026',
    accent: '#b8860b',
    image: 'certs/extra-02.png',
    note: 'Certificate of appreciation for attending and completing the three-day AI Boot Camp \u201926 (July 10\u201312, 2026) with active participation throughout.',
  },
  {
    title: 'Building Digital Clones with AI \u2014 Masterclass',
    issuer: 'DataCrumbs',
    category: 'Events',
    issued: 'Jul 10, 2026',
    accent: '#b8860b',
    image: 'certs/extra-03.png',
    note: 'Masterclass participation certificate recognising initiative and a commitment to deepening AI skills.',
  },
  {
    title: 'CSDF IT Battle 2026 \u2014 Quiz Competition',
    issuer: 'Center for Cyber Security & Digital Forensics',
    category: 'Events',
    issued: 'Jun 4, 2026',
    accent: '#b8860b',
    image: 'certs/extra-04.png',
    credentialId: 'CCSDF-2026-IT-CH-006',
    note: 'Participation in the CSDF IT Battle 2026, an IT knowledge quiz competition organised by the Center for Cyber Security & Digital Forensics.',
  },
  {
    title: 'Canva Design Milestone \u2014 10 Team Designs',
    issuer: 'Canva',
    category: 'Events',
    issued: '2026',
    accent: '#b8860b',
    image: 'certs/extra-05.png',
    note: 'Team achievement recognition from Canva for creating 10 designs \u2014 a milestone on the design journey.',
  },
  {
    title: 'AI and Digital Safety: Risks and Solutions \u2014 Webinar',
    issuer: 'Pakistan Rising Stars',
    category: 'Events',
    issued: '2026',
    accent: '#b8860b',
    image: 'certs/extra-06.png',
    note: 'Participation in an online webinar on AI and digital safety featuring guest speaker Mr. Ammar Jaffri, organised by Pakistan Rising Stars.',
  },
]

export const certificationFilters = [
  'All',
  'Coursera',
  'LinkedIn',
  'DigiSkills',
  'Internships',
  'Events',
]

export const education = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'University of Engineering and Technology, Lahore',
    period: '2025 \u2014 Present',
    badge: 'GPA 3.78',
    accent: '#1a7a6d',
    logo: logoUet,
    note: 'Coursework spanning Programming Fundamentals, Object-Oriented Programming, Data Structures, Database Systems, Digital Logic Design and AICT.',
  },
  {
    degree: 'FSc Pre-Engineering (Intermediate)',
    school: 'Aspire College Khanpur, Rahim Yar Khan',
    period: '2023 \u2014 2025',
    badge: 'A+',
    accent: '#2a4a5c',
    logo: logoAspire,
    note: 'Pre-engineering group with Mathematics, Physics and Chemistry \u2014 graduated with an A+ grade.',
  },
  {
    degree: 'Matriculation (Science)',
    school: 'Ali Higher Secondary School of Sciences, Khanpur',
    period: '2021 \u2014 2023',
    badge: 'A+',
    accent: '#0c6b58',
    logo: logoAliSchool,
    note: 'Science group with Mathematics, Biology, Chemistry and Physics \u2014 graduated with an A+ grade.',
  },
]

export const navLinks = [
  { id: 'home', label: 'Home', to: '/', type: 'section' },
  { id: 'about', label: 'About', to: '/', type: 'section' },
  { id: 'skills', label: 'Skills', to: '/', type: 'section' },
  { id: 'experience', label: 'Experience', to: '/', type: 'section' },
  { id: 'projects', label: 'Projects', to: '/projects', type: 'route' },
  { id: 'certificates', label: 'Certificates', to: '/certificates', type: 'route' },
  { id: 'contact', label: 'Contact', to: '/', type: 'section' },
]
