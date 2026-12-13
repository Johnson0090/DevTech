/**
 * Service catalogue, grouped by division.
 *
 * `slug` is used to pre-fill the service on the contact form
 * (`/contact?service=<slug>`).
 */

export const serviceGroups = [
  {
    id: 'academy',
    division: 'DevTech Academy',
    heading: 'Education and Training',
    intro:
      'Practical technology education and skills development for learners, individuals, schools and educators.',
    items: [
      {
        slug: 'coding-and-programming',
        title: 'Coding and Programming',
        icon: 'code',
        text: 'We introduce learners to programming concepts and help them develop the ability to create digital solutions.',
        offerings: [
          'Scratch programming',
          'Python programming',
          'HTML and CSS',
          'JavaScript',
          'Web development',
          'Programming logic and problem-solving',
        ],
        benefits: [
          'Builds computational thinking and logical reasoning',
          'Progresses from visual to text-based programming',
          'Learners leave with working projects of their own',
        ],
      },
      {
        slug: 'stem-and-robotics-education',
        title: 'STEM and Robotics Education',
        icon: 'robot',
        text: 'We provide practical STEM and robotics learning experiences that encourage creativity, experimentation and critical thinking.',
        offerings: [
          'Introduction to robotics',
          'Arduino programming',
          'Electronics and circuits',
          'Sensors and actuators',
          'Robot construction',
          'Automation projects',
          'STEM project development',
        ],
        benefits: [
          'Connects science and mathematics to real devices',
          'Encourages experimentation and iteration',
          'Develops teamwork through project work',
        ],
      },
      {
        slug: 'digital-skills-training',
        title: 'Digital Skills Training',
        icon: 'laptop',
        text: 'We help learners and individuals develop the digital skills needed to participate effectively in today’s digital environment.',
        offerings: [
          'Computer fundamentals',
          'Microsoft Office applications',
          'Internet and online research',
          'Digital productivity',
          'Cybersecurity awareness',
          'Responsible technology use',
        ],
        benefits: [
          'Suitable for complete beginners',
          'Builds confidence with everyday digital tools',
          'Focuses on safe and responsible technology use',
        ],
      },
      {
        slug: 'teacher-technology-training',
        title: 'Teacher Technology Training',
        icon: 'users',
        text: 'We support educators in integrating technology into teaching and learning.',
        offerings: [
          'Google Classroom',
          'Interactive learning platforms',
          'Digital teaching resources',
          'Educational technology tools',
          'Technology-assisted assessment',
        ],
        benefits: [
          'Reduces time spent on routine classroom tasks',
          'Gives teachers ready-to-use digital resources',
          'Improves learner engagement in lessons',
        ],
      },
    ],
  },
  {
    id: 'solutions',
    division: 'DevTech Solutions',
    heading: 'Digital Solutions',
    intro:
      'Digital products and software that help individuals, businesses and organisations work more effectively.',
    items: [
      {
        slug: 'website-development',
        title: 'Website Development',
        icon: 'globus',
        text: 'We design and develop responsive websites for businesses, schools and organisations.',
        offerings: [
          'Corporate and institutional websites',
          'Responsive layouts for phone, tablet and desktop',
          'Content structure and page design',
          'Search engine friendly markup',
        ],
        benefits: [
          'A credible online presence for your organisation',
          'Easy for visitors to find what they need',
          'Built to be maintained and extended over time',
        ],
      },
      {
        slug: 'web-application-development',
        title: 'Web Application Development',
        icon: 'window',
        text: 'We develop interactive web applications that help organisations manage processes and improve productivity.',
        offerings: [
          'Custom dashboards and portals',
          'Form and workflow automation',
          'Role-based access for staff',
          'Integration with existing systems',
        ],
        benefits: [
          'Replaces repeated manual work with clear processes',
          'Gives teams a single place to work from',
          'Scales as the organisation grows',
        ],
      },
      {
        slug: 'software-development',
        title: 'Software Development',
        icon: 'terminal',
        text: 'We build software solutions based on specific operational and business requirements.',
        offerings: [
          'Requirements analysis and scoping',
          'Custom desktop and server applications',
          'Data import, export and reporting',
          'Maintenance and iteration',
        ],
        benefits: [
          'Software shaped around how your organisation actually works',
          'Clear documentation and handover',
          'Room to extend functionality later',
        ],
      },
      {
        slug: 'business-management-systems',
        title: 'Business Management Systems',
        icon: 'chart',
        text: 'We develop digital management systems that can support the day-to-day running of schools and businesses.',
        offerings: [
          'School administration',
          'Student information management',
          'Business operations',
          'Record management',
          'Reporting and data management',
        ],
        benefits: [
          'Records stay in one place and are easy to find',
          'Reports are produced from live data',
          'Reduces paperwork and duplicated entry',
        ],
      },
      {
        slug: 'database-solutions',
        title: 'Database Solutions',
        icon: 'database',
        text: 'We design and implement database-driven applications for effective data storage and management.',
        offerings: [
          'Database design and modelling',
          'Data migration and clean-up',
          'Backup and recovery planning',
          'Secure access and permissions',
        ],
        benefits: [
          'Reliable, well-structured storage of business data',
          'Faster reporting and search',
          'Reduced risk of data loss',
        ],
      },
      {
        slug: 'graphic-design-and-digital-media',
        title: 'Graphic Design and Digital Media',
        icon: 'pencil',
        text: 'We provide digital design services for branding, promotional materials, social media and other communication needs.',
        offerings: [
          'Brand and identity assets',
          'Promotional and event material',
          'Social media graphics',
          'Presentation and report design',
        ],
        benefits: [
          'Consistent visual identity across channels',
          'Material that is ready to print or publish',
          'Designs aligned with your audience',
        ],
      },
      {
        slug: 'it-consultancy',
        title: 'IT Consultancy',
        icon: 'compass',
        text: 'We provide technology guidance and support to individuals and organisations seeking to improve their use of technology.',
        offerings: [
          'Technology needs assessment',
          'Tool and platform recommendations',
          'Digital transformation planning',
          'Staff technology guidance',
        ],
        benefits: [
          'Clear direction before you invest',
          'Decisions based on your actual requirements',
          'Practical steps rather than abstract strategy',
        ],
      },
    ],
  },
  {
    id: 'innovation',
    division: 'DevTech Innovation',
    heading: 'Innovation and Technology',
    intro:
      'Hands-on exploration of robotics, electronics and connected systems, turning ideas into working prototypes.',
    items: [
      {
        slug: 'robotics-and-automation',
        title: 'Robotics and Automation',
        icon: 'robot',
        text: 'Development and experimentation with robotic systems and automated processes.',
        offerings: [
          'Mobile robot builds',
          'Automated mechanical sequences',
          'Motor and sensor control',
          'Testing and iteration',
        ],
        benefits: [
          'Concepts proven on real hardware',
          'Repeatable, documented builds',
          'A starting point for larger automation work',
        ],
      },
      {
        slug: 'electronics-and-embedded-systems',
        title: 'Electronics and Embedded Systems',
        icon: 'chip',
        text: 'Practical electronic circuit design, microcontrollers and embedded programming.',
        offerings: [
          'Circuit design and assembly',
          'Microcontroller programming',
          'Sensor and actuator interfacing',
          'Power and enclosure considerations',
        ],
        benefits: [
          'Working prototypes rather than diagrams',
          'Safe, documented wiring and code',
          'Builds a foundation for product development',
        ],
      },
      {
        slug: 'arduino-projects',
        title: 'Arduino Projects',
        icon: 'cpu',
        text: 'Designing and developing projects using Arduino and compatible electronic components.',
        offerings: [
          'Arduino programming',
          'Component selection',
          'Project assembly and debugging',
          'Documentation of the build',
        ],
        benefits: [
          'Accessible entry point into electronics',
          'Reusable code and circuits',
          'Great for learners and rapid experiments',
        ],
      },
      {
        slug: 'smart-systems-and-iot',
        title: 'Smart Systems and IoT',
        icon: 'wifi',
        text: 'Exploring connected devices, sensor-based systems and intelligent automation.',
        offerings: [
          'Sensor data collection',
          'Device connectivity',
          'Remote monitoring concepts',
          'Automation rules and alerts',
        ],
        benefits: [
          'Visibility into remote or physical processes',
          'Less need for manual checking',
          'Foundation for data-driven decisions',
        ],
      },
      {
        slug: 'prototyping',
        title: 'Prototyping',
        icon: 'tools',
        text: 'Transforming ideas into working prototypes through design, electronics and programming.',
        offerings: [
          'Concept development',
          'Rapid physical and software prototypes',
          'Testing with users',
          'Iteration and refinement',
        ],
        benefits: [
          'Tests an idea before large investment',
          'Surfaces problems early',
          'Produces something you can demonstrate',
        ],
      },
    ],
  },
]

export const allServices = serviceGroups.flatMap((group) =>
  group.items.map((item) => ({ ...item, division: group.division })),
)

export function getService(slug) {
  return allServices.find((service) => service.slug === slug)
}
