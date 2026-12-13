/**
 * Training packages and special programmes.
 *
 * Fees and durations are deliberately not included — the brief requires that
 * they are managed by the company, not hard-coded here (or advertised) until
 * confirmed. Add them to each package when they are ready.
 */

export const packages = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Discover the World of Technology.',
    areas: [
      'Computer fundamentals',
      'Introduction to coding',
      'Basic electronics',
      'Introduction to robotics',
      'Digital literacy',
      'Basic problem-solving',
    ],
    accent: 'blue',
  },
  {
    id: 'maker',
    name: 'Maker',
    tagline: 'Learn by Creating.',
    areas: [
      'Programming fundamentals',
      'Arduino programming',
      'Electronic circuits',
      'Robotics construction',
      'Sensors and motors',
      'Practical STEM projects',
    ],
    accent: 'navy',
  },
  {
    id: 'innovator',
    name: 'Innovator',
    tagline: 'Think Beyond. Create Solutions.',
    areas: [
      'Advanced programming',
      'Robotics and automation',
      'Embedded systems',
      'IoT concepts',
      'Project design',
      'Prototyping',
      'Problem-solving and innovation',
    ],
    accent: 'cyan',
  },
]

export const specialProgrammes = [
  {
    id: 'school-clubs',
    title: 'School Robotics and STEM Clubs',
    text: 'For schools interested in establishing technology and innovation clubs.',
    icon: 'robot',
  },
  {
    id: 'coding-bootcamps',
    title: 'Coding Bootcamps',
    text: 'Practical programming training for beginners and developing programmers.',
    icon: 'code',
  },
  {
    id: 'teacher-training',
    title: 'Teacher Technology Training',
    text: 'Professional development for educators seeking to integrate technology into classroom instruction.',
    icon: 'users',
  },
  {
    id: 'digital-skills-workshops',
    title: 'Digital Skills Workshops',
    text: 'Technology workshops for individuals, communities and organisations.',
    icon: 'laptop',
  },
]

/** Options offered in the programme registration form. */
export const programmeOptions = [
  ...packages.map((item) => `${item.name} programme`),
  ...specialProgrammes.map((item) => item.title),
]

export const ageGroups = [
  'Under 10',
  '10 – 13',
  '14 – 17',
  '18 – 24',
  '25 and above',
  'Mixed group',
]
