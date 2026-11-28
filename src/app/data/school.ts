import { NavigationItem, SchoolConfig } from '../types';

export const navigationItems: NavigationItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'classes', label: 'Classes', href: '#classes' },
  { id: 'teachers', label: 'Teachers', href: '#teachers' },
  { id: 'staff', label: 'Staff', href: '#staff' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'blog', label: 'Blog', href: '#blog' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/**
 * Centralized Configuration for Nav Bharat Nirman English Medium School
 * Modify this file anytime to update school information across the entire website.
 */
export const schoolConfig: SchoolConfig = {
  name: 'Nav Bharat Nirman English Medium School',
  alternativeName: 'Nev Bharat Nirmaan English Medium School',
  shortName: 'NBN English Medium School',
  tagline: 'Quality Education • Moral Values • Holistic Growth',
  established: '2012',
  schoolType: 'Co-Educational',
  category: 'Primary with Upper Primary',
  campusType: 'Rural Campus',
  mediumOfInstruction: 'English',
  additionalLanguages: ['Hindi', 'Sanskrit'],
  classesOffered: 'Nursery to Class VIII',
  building: 'Private School Building (Two Blocks, ~28 Classrooms)',
  logo: '/school-logo.svg',

  // Location & Administrative Details
  address: 'Rajiv Nagar, Chatwal, Chanho, Ranchi, Jharkhand, India – 835214',
  adminDetails: {
    district: 'Ranchi',
    block: 'Chanho',
    panchayat: 'Raghunathpur',
    village: 'Chatwal',
    assemblyConstituency: 'Mandar (ST)',
    parliamentaryConstituency: 'Lohardaga (ST)',
    pinCode: '835214',
  },

  // Contact Information
  phone: '+91 94311 00000', // School administrative helpline
  email: 'info@nbnschool.edu.in',
  officeHours: 'Monday – Saturday: 8:00 AM – 2:30 PM',
  admissionHours: 'Monday – Saturday: 9:00 AM – 1:30 PM',

  // School Leadership
  leadership: {
    headMaster: {
      name: 'Parmeshwar Kumar Mahto',
      designation: 'Head Master',
    },
    respondent: {
      name: 'Nageshwar Thakur',
      designation: 'School Respondent & Administrative Lead',
    },
  },

  // Student Demographics
  studentStats: {
    total: 320,
    boys: 181,
    girls: 139,
  },

  // Faculty Demographics
  facultyStats: {
    total: 26,
    male: 9,
    female: 20,
    postgraduate: 4,
  },

  // Core Vision & Mission
  vision:
    'Nav Bharat Nirman English Medium School is committed to providing quality education in a disciplined and nurturing environment, focusing on academic excellence, character development, moral values, and overall student growth.',
  visionLong:
    'To become one of the leading educational institutions in the Chanho region by providing modern education with traditional values and holistic student development.',
  mission:
    'To provide quality education that nurtures academic excellence, discipline, confidence, creativity, and strong moral values while preparing students to become responsible citizens.',

  // Reasons to Choose NBN School
  whyChoose: [
    'English Medium Education from foundational to upper primary',
    'Experienced and dedicated teaching staff of 26 teachers',
    'Safe and disciplined learning environment',
    'Focus on moral values and character development',
    'Modern digital learning and ICT lab facilities',
    'Spacious playground and active physical education',
    'Affordable and accessible quality education for rural families',
    'Supportive co-educational learning atmosphere',
    'Holistic student development integrating academics, sports & arts',
  ],

  // Key Facilities
  facilities: [
    'English Medium Education',
    'Smart Learning Environment',
    'Qualified & Caring Teachers',
    'Computer Education & ICT Lab',
    'Dedicated School Library',
    'Spacious Playground',
    'Clean Drinking Water Facility',
    'Separate Washrooms for Boys & Girls',
    'Reliable Electricity & Solar Power',
    'Internet Connectivity',
    'Periodic Medical Check-ups',
    'Safe Campus with Boundary Wall',
    'Rainwater Harvesting System',
    'Ramps for Accessibility',
  ],

  // Physical Infrastructure
  infrastructure: [
    'Private School Building with Two Dedicated Blocks',
    'Approximately 28 Spacious, Well-Ventilated Classrooms',
    'Head Teacher and Administrative Office Room',
    'Secure Perimeter Boundary Wall',
    'Spacious Campus Playground for Sports and Assemblies',
    'Well-Stocked School Library with Reference Books',
    'Pure Drinking Water Installation',
    'Dedicated Solar Power Generation Facility',
    'Ramps for Easy Wheelchair Accessibility',
    'Separate Sanitary Washrooms for Boys and Girls',
    'Hygiene and Handwashing Stations',
  ],

  // Digital Learning Assets
  digitalLearning: [
    'Modern ICT Computer Laboratory',
    'Computer Literacy Education from Early Grades',
    '7 Functional Desktop Computer Terminals',
    '2 High-Speed Administrative Laptops',
    '2 Dedicated Printing and Document Units',
    'Broadband Internet Access for Teacher Research',
  ],

  // Classes Offered
  classesList: [
    'Nursery',
    'LKG',
    'UKG',
    'Class I',
    'Class II',
    'Class III',
    'Class IV',
    'Class V',
    'Class VI',
    'Class VII',
    'Class VIII',
  ],

  // Quick Stats Highlight
  stats: [
    { value: '320+', label: 'Total Students', description: '181 Boys & 139 Girls enrolled' },
    { value: '26', label: 'Faculty Members', description: 'Experienced & PG qualified teachers' },
    { value: '2012', label: 'Established', description: 'Over a decade of academic service' },
    { value: '28', label: 'Classrooms', description: 'Two blocks with ICT Lab & Library' },
  ],

  // SEO & Discoverability Keywords
  keywords: [
    'Nav Bharat Nirman English Medium School',
    'Nav Bharat Nirman School Ranchi',
    'English Medium School Chanho',
    'Best School in Chanho',
    'Schools in Ranchi',
    'Primary School Ranchi',
    'Upper Primary School Ranchi',
    'English Medium Education Ranchi',
    'Nav Bharat Nirman Rajiv Nagar',
    'School in Rajiv Nagar Chanho',
  ],

  socialLinks: [
    { platform: 'Facebook', url: 'https://facebook.com' },
    { platform: 'YouTube', url: 'https://youtube.com' },
  ],
};
