import { StaffMember } from '../types';

export const staffData: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Parmeshwar Kumar Mahto',
    role: 'Head Master',
    department: 'Administration',
    email: 'headmaster@nbnschool.edu.in',
    phone: '+91 94311 00000',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
    bio: 'Providing institutional vision, academic supervision, and community leadership at Nav Bharat Nirman.',
  },
  {
    id: 'staff-2',
    name: 'Nageshwar Thakur',
    role: 'Respondent & Administrative Lead',
    department: 'Administration',
    email: 'respondent@nbnschool.edu.in',
    phone: '+91 94311 00001',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    bio: 'Oversees school governance, government coordination, admissions, and campus operations in Chanho.',
  },
  {
    id: 'staff-3',
    name: 'Sunita Kumari',
    role: 'Senior Academic Coordinator',
    department: 'Faculty Leadership',
    email: 'coordinator@nbnschool.edu.in',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop&q=80',
    bio: 'Coordinates primary and upper primary curriculum, examinations, and teacher training sessions.',
  },
  {
    id: 'staff-4',
    name: 'Manoj Kumar Sahu',
    role: 'ICT Lab & Computer Instructor',
    department: 'Operations',
    email: 'ict@nbnschool.edu.in',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
    bio: 'Manages the 7 campus computers, 2 laptops, printing facilities, and teaches students basic digital literacy.',
  },
  {
    id: 'staff-5',
    name: 'Pooja Devi',
    role: 'Student Welfare & Health Coordinator',
    department: 'Student Support',
    email: 'support@nbnschool.edu.in',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=80',
    bio: 'Coordinates regular student medical check-ups, clean drinking water testing, and girl student welfare.',
  },
  {
    id: 'staff-6',
    name: 'Sanjay Bhagat',
    role: 'Sports & Discipline In-charge',
    department: 'Operations',
    email: 'sports@nbnschool.edu.in',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&auto=format&fit=crop&q=80',
    bio: 'Leads morning physical assemblies, playground games, annual sports day, and campus discipline.',
  },
];

export const staffDepartments: Array<'All' | 'Administration' | 'Faculty Leadership' | 'Student Support' | 'Operations'> = [
  'All',
  'Administration',
  'Faculty Leadership',
  'Student Support',
  'Operations',
];
