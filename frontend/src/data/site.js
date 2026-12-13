/**
 * Central site configuration and shared content.
 *
 * Anything the company has not confirmed yet is intentionally left empty —
 * the UI hides those fields instead of showing invented details. Fill them in
 * here and they appear across the website automatically.
 */

export const site = {
  name: 'DevTech IT Solutions',
  shortName: 'DevTech',
  tagline: 'Empowering Lives Through Technology.',
  email: 'devtechsolutionsgh@gmail.com',
  // Add these only when confirmed by the company.
  phone: '',
  whatsapp: '',
  location: '',
  socials: [], // e.g. { label: 'LinkedIn', href: 'https://...' }
  introduction:
    'A technology education and digital solutions company helping people learn, build and innovate with technology.',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Programmes', to: '/programmes' },
  { label: 'Our Projects', to: '/projects' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact Us', to: '/contact' },
]

export const divisions = [
  {
    id: 'academy',
    name: 'DevTech Academy',
    short: 'Technology education and professional skills development.',
    description:
      'We provide practical technology education and skills development programmes designed to prepare learners for the digital world.',
    areas: [
      'Coding and programming',
      'STEM education',
      'Robotics and electronics',
      'Computer literacy',
      'Digital skills development',
      'Technology workshops and training',
    ],
  },
  {
    id: 'solutions',
    name: 'DevTech Solutions',
    short: 'Software development, websites and digital solutions.',
    description:
      'We develop digital solutions that help individuals, businesses and organisations improve their operations, productivity and online presence.',
    areas: [
      'Website development',
      'Web application development',
      'Software development',
      'Business management systems',
      'Database solutions',
      'Graphic design and digital media',
      'IT consultancy',
    ],
  },
  {
    id: 'innovation',
    name: 'DevTech Innovation',
    short: 'Robotics, electronics, automation and technological experimentation.',
    description:
      'We explore technology through creativity, experimentation and practical problem-solving. Our innovation activities focus on developing solutions using electronics, robotics, automation and emerging technologies.',
    areas: [
      'Robotics and automation',
      'Arduino and electronics',
      'Smart systems',
      'Prototyping',
      'IoT projects',
      'Technology research and experimentation',
    ],
  },
]

export const values = [
  {
    title: 'Practical Learning',
    text: 'We emphasise hands-on experience rather than theory alone.',
    icon: 'tools',
  },
  {
    title: 'Innovation',
    text: 'We encourage creativity and technological exploration.',
    icon: 'bulb',
  },
  {
    title: 'Problem-Solving',
    text: 'We use technology to address everyday challenges.',
    icon: 'puzzle',
  },
  {
    title: 'Accessibility',
    text: 'We make technology learning approachable for different skill levels.',
    icon: 'open',
  },
  {
    title: 'Quality',
    text: 'We aim to deliver meaningful educational and digital solutions.',
    icon: 'badge',
  },
]

export const coreValues = [
  {
    title: 'Innovation',
    text: 'Continuously exploring new ideas and possibilities.',
    icon: 'bulb',
  },
  {
    title: 'Excellence',
    text: 'Striving for quality in everything we do.',
    icon: 'badge',
  },
  {
    title: 'Integrity',
    text: 'Maintaining honesty and professionalism.',
    icon: 'shield',
  },
  {
    title: 'Creativity',
    text: 'Encouraging original thinking and experimentation.',
    icon: 'pencil',
  },
  {
    title: 'Empowerment',
    text: 'Equipping people with knowledge and practical skills.',
    icon: 'open',
  },
  {
    title: 'Collaboration',
    text: 'Working together to achieve meaningful results.',
    icon: 'users',
  },
]

export const approach = [
  {
    title: 'Understand',
    text: 'Identify the needs and challenges of our learners or clients.',
  },
  {
    title: 'Learn',
    text: 'Develop relevant knowledge and understanding.',
  },
  {
    title: 'Create',
    text: 'Apply knowledge through practical activities and projects.',
  },
  {
    title: 'Innovate',
    text: 'Improve ideas and develop useful solutions.',
  },
]

export const mission =
  'To empower individuals and organisations through accessible technology education, innovative digital solutions and practical skills development.'

export const vision =
  'To become a leading technology education and innovation company that inspires creativity, develops digital capabilities and contributes to technological advancement.'

export const partnershipSteps = [
  {
    title: 'Consultation',
    text: "Understand the school's needs and objectives.",
  },
  {
    title: 'Planning',
    text: 'Develop an appropriate training or club programme.',
  },
  {
    title: 'Implementation',
    text: 'Deliver the agreed training and activities.',
  },
  {
    title: 'Evaluation',
    text: 'Review progress and learning outcomes.',
  },
]

export const schoolServices = [
  {
    title: 'Robotics and STEM Club Establishment',
    text: 'We support schools in establishing and running robotics and STEM clubs where students explore technology through practical activities.',
    icon: 'robot',
  },
  {
    title: 'Coding and Programming Education',
    text: 'We introduce students to programming concepts and guide them in developing digital projects.',
    icon: 'code',
  },
  {
    title: 'Teacher Technology Training',
    text: 'We help teachers develop the confidence and skills to integrate technology into teaching and learning.',
    icon: 'users',
  },
  {
    title: 'STEM Workshops',
    text: 'We organise practical technology learning experiences that encourage students to explore, experiment and innovate.',
    icon: 'bulb',
  },
  {
    title: 'Educational Technology Support',
    text: 'We help schools explore and implement appropriate digital tools for teaching, learning and administration.',
    icon: 'laptop',
  },
]
