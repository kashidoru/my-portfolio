import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'kcmi-library',
    title: 'KCMI Library Management System',
    description: 'Built a full-stack web system with real-time availability, borrowing workflows, and role-based access for librarians and students.',
    tags: ['Next.js', 'Prisma', 'MySQL', 'React Native', 'Expo'],
    thumbnail: '/projects/kcmi-library.jpg',
    pullQuote: 'Built for the librarian who lost track of 200 books a year.',
    problemStatement: 'The library tracked 500+ books with paper records. Staff spent hours on borrowing and returns with no visibility into availability.',
    metrics: { timeline: 'Capstone project', teamSize: 'Solo', impact: 'Serving KCMI Church' },
    links: {
      live: 'https://kcmi-library-system.vercel.app/',
      github: 'https://github.com/kashidoru/kcmi-library-system',
    },
  },
  {
    id: 'gov-agency',
    title: 'Government Agency System Redesign',
    description: 'Rebuilt a government office system from screenshots and interviews: role boundaries, audit-ready access design, and a clean workflow baseline.',
    tags: ['Requirements', 'Role Design', 'Next.js', 'Vercel'],
    thumbnail: '/projects/gov-agency.jpg',
    pullQuote: 'Built for a government office where everyone shares two roles — and the public needed access without ever creating an account.',
    problemStatement: 'No codebase and no documentation. Only screenshots of the old system and a supervisor walkthrough of what was broken.',
    metrics: { timeline: 'Internship project', teamSize: 'Solo', impact: 'Clearer access + safer operations' },
    links: {
      github: 'https://github.com/kashidoru',
    },
  },
  {
    id: 'rental-system',
    title: 'Dress Rental & Reservation System',
    description: 'Automated availability calendar, sizing appointments, and billing in one system.',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'In Progress'],
    thumbnail: '/projects/rental-system.jpg',
    pullQuote: 'Authentication was not optional — customers needed to trust it.',
    problemStatement: 'Rental businesses managed availability through DMs and spreadsheets — double-bookings were common.',
    metrics: { timeline: 'In development', teamSize: 'Solo', impact: 'Rental business automation' },
    links: {
      github: 'https://github.com/kashidoru/rental-system',
    },
  },
  {
    id: '1',
    title: 'Meridian Brand System',
    description: 'Complete brand identity for a sustainable architecture firm.',
    tags: ['brand identity', 'typography', 'guidelines'],
    thumbnail: '/projects/meridian.jpg',
    pullQuote: 'Identity before interface.',
    metrics: { timeline: '6 months', teamSize: '3 designers', impact: '40% brand recall increase' },
  },
  {
    id: '2',
    title: 'Pulse Health Dashboard',
    description: 'Data visualization system for hospital patient monitoring.',
    tags: ['ui design', 'data viz', 'healthcare'],
    thumbnail: '/projects/pulse.jpg',
    pullQuote: 'Clarity saves lives.',
    metrics: { timeline: '8 months', teamSize: '5 designers', impact: '60% faster decision time' },
  },
  {
    id: '3',
    title: 'Civic Voice Platform',
    description: 'Accessible public consultation platform for local government.',
    tags: ['accessibility', 'public sector', 'service design'],
    thumbnail: '/projects/civic.jpg',
    pullQuote: 'Design for everyone.',
    metrics: { timeline: '12 months', teamSize: '4 designers', impact: 'WCAG 2.1 AA certified' },
  },
];

export const personalInfo = {
  name: 'Jade Lawrence S. Arcenal',
  email: 'hello@jadelawrence.design',
  bio: 'Junior Full-Stack Developer specializing in Next.js, Prisma, and MySQL. I build complete web and mobile systems with complex database architecture. My capstone project — an enterprise library management system with 18 database models, reservation queues, and automated fines — serves KCMI Church with both web dashboard and React Native mobile app.',
  github: 'https://github.com/kashidoru',
  stats: [
    { label: 'Stack', value: 'Next.js' },
    { label: 'ORM', value: 'Prisma' },
    { label: 'Database', value: 'MySQL' },
    { label: 'Mobile', value: 'Expo' },
  ],
};
