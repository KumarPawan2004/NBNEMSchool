import { BlogPost } from '../types';

export const blogCategories = [
  'All',
  'Academic',
  'Events',
  'Activities',
  'Community',
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export const blogPostsData: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Admissions Open: Nursery to Class VIII for the Academic Session',
    excerpt: 'Welcoming parents and children from Rajiv Nagar, Chatwal, and Chanho block for new admissions.',
    content: [
      'Nav Bharat Nirman English Medium School is pleased to announce admissions open from Nursery to Class VIII for the upcoming academic session. Our school provides dedicated English Medium education tailored to rural students with strong emphasis on discipline and moral values.',
      'Parents seeking admission are cordially invited to visit our school campus in Rajiv Nagar, Chatwal, Chanho. Our administrative desk is available Monday through Saturday from 9:00 AM to 1:30 PM to guide you regarding documents and curriculum overview.',
      'Special focus is placed on small class sizes, individualized attention from our 26 dedicated teachers, and foundational language development in English, Hindi, and Sanskrit.',
    ],
    category: 'Academic',
    date: 'November 15, 2026',
    readTime: '3 min read',
    author: {
      name: 'Parmeshwar Kumar Mahto',
      role: 'Head Master',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    },
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80',
    imageAlt: 'Students and teacher during an interactive classroom session',
  },
  {
    id: 'post-2',
    title: 'Computer Education & Digital Literacy Sessions in our ICT Lab',
    excerpt: 'Upper primary students learn fundamental typing, operating systems, and computer applications.',
    content: [
      'In today’s digital era, computer literacy is crucial. At Nav Bharat Nirman English Medium School, our ICT Laboratory equipped with 7 functional desktop systems and 2 laptops provides weekly practical computer sessions for students of Classes V to VIII.',
      'Students are taught keyboard navigation, word processing, basic digital spreadsheets, and internet educational research under the guidance of our computer instructor.',
      'This initiative bridges the digital divide for students in rural Chanho, preparing them with practical skills for modern higher education.',
    ],
    category: 'Activities',
    date: 'November 05, 2026',
    readTime: '3 min read',
    author: {
      name: 'Manoj Kumar Sahu',
      role: 'ICT Instructor',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    },
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
    imageAlt: 'Students learning computer operations in the school ICT lab',
  },
  {
    id: 'post-3',
    title: 'Annual Student Health & Medical Check-up Camp Conducted',
    excerpt: 'Comprehensive vision, general wellness, and hygiene screening organized for all 320 students.',
    content: [
      'A comprehensive student medical screening camp was conducted at the Nav Bharat Nirman campus in coordination with regional health professionals. All 320 enrolled boys and girls underwent height, weight, eyesight, dental, and general health screenings.',
      'Health cards were updated for every student and health guidelines were distributed to parents during the afternoon follow-up session.',
      'We place utmost priority on physical wellbeing, clean drinking water, and sanitary facilities as foundations for effective learning.',
    ],
    category: 'Community',
    date: 'October 24, 2026',
    readTime: '3 min read',
    author: {
      name: 'Pooja Devi',
      role: 'Health Coordinator',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
    },
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80',
    imageAlt: 'Medical check-up and student health camp session',
  },
  {
    id: 'post-4',
    title: 'Annual Sports Day & Traditional Rural Games Tournament',
    excerpt: 'Students showcased teamwork and athletic talent in track races, kabaddi, and kho-kho.',
    content: [
      'The school playground came alive with enthusiastic cheers as students from Nursery through Class VIII participated in our Annual Sports Day competitions.',
      'Events included sprints, relay races, sack race for pre-primary, and traditional matches of kabaddi and kho-kho for upper primary boys and girls.',
      'Head Master Parmeshwar Kumar Mahto awarded certificates and medals to the winning teams, praising their sportsmanship and team spirit.',
    ],
    category: 'Events',
    date: 'October 15, 2026',
    readTime: '2 min read',
    author: {
      name: 'Sanjay Bhagat',
      role: 'Sports In-charge',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80',
    },
    image: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&auto=format&fit=crop&q=80',
    imageAlt: 'Students competing in outdoor school playground sports',
  },
  {
    id: 'post-5',
    title: 'Celebration of Hindi & Sanskrit Diwas with Recitation Contest',
    excerpt: 'Fostering cultural roots alongside English medium instruction through shloka recitation.',
    content: [
      'While English is our medium of instruction, Nav Bharat Nirman places strong emphasis on our Indian linguistic heritage. Students recited classical Sanskrit shlokas and Hindi patriotic poems during a special assembly.',
      'Senior teacher Anjali Pandey emphasized that mastering English alongside mother tongues provides our village youth with a balanced global and cultural outlook.',
    ],
    category: 'Academic',
    date: 'September 14, 2026',
    readTime: '2 min read',
    author: {
      name: 'Anjali Pandey',
      role: 'Sanskrit & Hindi Lead',
      avatar: 'https://images.unsplash.com/photo-1580894732474-51545642d99d?w=200&auto=format&fit=crop&q=80',
    },
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=80',
    imageAlt: 'Books and study materials representing language learning',
  },
  {
    id: 'post-6',
    title: 'Parent-Teacher Meeting & Academic Progress Review',
    excerpt: 'Constructive dialogue between parents from Chatwal and faculty on student discipline and attendance.',
    content: [
      'The semester Parent-Teacher Meeting was held on campus with over 85% parental attendance. Teachers shared quarterly test answer sheets, handwriting progress notebooks, and attendance records with families.',
      'School Respondent Nageshwar Thakur addressed the gathering, thanking parents for their trust and cooperation in making Nav Bharat Nirman the preferred English medium school in Chanho.',
    ],
    category: 'Community',
    date: 'August 28, 2026',
    readTime: '3 min read',
    author: {
      name: 'Nageshwar Thakur',
      role: 'School Respondent',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    },
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80',
    imageAlt: 'Notebooks and desk representing parent teacher conference',
  },
];
