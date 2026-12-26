export const PROFILE = {
  name: 'Sachin Kumar',
  wordmark: 'SACHIN KUMAR',
  eyebrow: "HELLO, I'M SACHIN",
  headline: 'Building useful things for the digital world.',
  lead: "I'm Sachin Kumar — a BCA graduate interested in frontend development, SEO, and creating practical digital experiences.",
  status: 'BCA Graduate · Class of 2026',
  location: 'Aurangabad, Bihar, India',
  languages: 'Hindi and English',
  educationShort: 'BCA',
  graduationYear: '2026',
  tagline: 'Designed with purpose. Built with curiosity.',
  email: 'sky593994@gmail.com',
  phoneDisplay: '+91 9717052996',
  phoneHref: '+919717052996',
  linkedinUrl: 'https://www.linkedin.com/in/sachin-kr-yadav/',
  linkedinLabel: 'linkedin.com/in/sachin-kr-yadav',
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT = {
  statement:
    'Exploring how technology can solve everyday problems and turning ideas into practical digital projects.',
  paragraphs: [
    "I'm a Bachelor of Computer Applications graduate with an interest in building useful digital experiences.",
    'My interests span frontend web development, search engine optimization, and digital design. I enjoy exploring how technology can solve everyday problems and turning ideas into practical projects.',
    'I believe in learning through experimentation, building things independently, and continuously improving my technical and creative abilities.',
  ],
  facts: [
    { label: 'EDUCATION', value: 'BCA' },
    { label: 'GRADUATION', value: '2026' },
    { label: 'LOCATION', value: 'Aurangabad, Bihar, India' },
    { label: 'LANGUAGES', value: 'Hindi and English' },
  ],
}

export const PRIMARY_SKILL_CATEGORY = {
  label: 'CORE FOCUS',
  title: 'Frontend Development',
  description:
    'Knowledge of building responsive and user-friendly web interfaces using core frontend technologies.',
  items: [
    { name: 'HTML', note: 'Semantic structure' },
    { name: 'CSS', note: 'Responsive layouts' },
    { name: 'JavaScript', note: 'Interactivity & logic' },
  ],
}

export const SECONDARY_SKILL_CATEGORIES = [
  {
    label: 'VISIBILITY',
    title: 'Search Engine Optimization',
    description:
      'Understanding of SEO practices focused on website visibility and optimization.',
    type: 'chips',
    items: ['On-page SEO', 'Off-page SEO'],
  },
  {
    label: 'FOUNDATIONS',
    title: 'Programming & Databases',
    description: 'Core programming fundamentals and ongoing database study.',
    type: 'detailed',
    items: [
      {
        name: 'C Programming',
        badge: 'Basic knowledge',
        learning: false,
        detail: 'Foundational syntax, logic, and procedural programming concepts.',
      },
      {
        name: 'SQL',
        badge: 'Currently learning',
        learning: true,
        detail: 'Understanding of basic queries and data handling.',
      },
    ],
  },
  {
    label: 'VISUAL CRAFT',
    title: 'Creative Design',
    description: 'Practical visual communication for digital and print formats.',
    type: 'chips',
    items: [
      'Poster design',
      'Banner design',
      'Logo design',
      'Canva',
      'Photoshop or similar tools',
    ],
  },
  {
    label: 'DOMAIN EXPOSURE',
    title: 'Logistics Knowledge',
    description: 'Foundational awareness of cargo handling and process documentation.',
    type: 'chips',
    items: ['Cargo operations', 'Documentation', 'Logistics processes'],
  },
]

export const EDUCATION = [
  {
    year: '2026',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Sachchidanand Sinha College',
    details: 'Magadh University · Aurangabad, Bihar',
    percentage: '77%',
    latest: true,
  },
  {
    year: '2023',
    degree: 'Higher Secondary / Intermediate',
    institution: 'Senior Secondary School Dumri, Aurangabad',
    details: 'Board: BSEB, Patna',
    percentage: '62.80%',
    latest: false,
  },
  {
    year: '2021',
    degree: 'Secondary Education / Class 10',
    institution: 'Government Boys Senior Secondary School',
    details: 'Tikri Kalan, Delhi · Board: CBSE',
    percentage: '71%',
    latest: false,
  },
]

export const CERTIFICATIONS = [
  {
    number: '01',
    title: 'Cargo Booking Clerk',
    issuer: 'Logistics Skill Council under Skill India',
    year: 'November 2023',
  },
  {
    number: '02',
    title: 'C Programming',
    issuer: 'Code I Technology, Aurangabad',
    year: '2024',
  },
]
