import { SchoolProgram } from '../types';

export const classesData: SchoolProgram[] = [
  {
    id: 'pre-primary',
    title: 'Pre-Primary Section',
    grades: 'Nursery, LKG & UKG',
    ages: 'Ages 3–5',
    accent: 'blue',
    description: 'Foundational play-way learning fostering joyful alphabet discovery, number rhymes, spoken English, and social interaction.',
    highlights: [
      'Interactive English & Phonetics',
      'Early Numeracy & Counting',
      'Storytelling, Hindi & Sanskrit Rhymes',
      'Creative Drawing, Play & Motor Skills',
    ],
    curriculumOverview: 'Designed for young rural learners to build confidence in English conversational basics while celebrating regional cultural roots in a safe, caring classroom environment.',
    schedule: '8:30 AM – 1:00 PM (Mon – Sat)',
  },
  {
    id: 'primary-school',
    title: 'Primary School',
    grades: 'Class I to Class V',
    ages: 'Ages 6–10',
    accent: 'green',
    description: 'Structured English medium education developing reading fluency, arithmetic, environmental science, Hindi, and Sanskrit basics.',
    highlights: [
      'English Reader, Grammar & Creative Writing',
      'Mathematics & Problem Solving',
      'Environmental Studies (EVS)',
      'Hindi & Sanskrit Language Foundations',
    ],
    curriculumOverview: 'Emphasis on conceptual understanding, regular textbook reading, neat handwriting, disciplined study habits, and interactive blackboard learning across all five grades.',
    schedule: '8:00 AM – 2:00 PM (Mon – Sat)',
  },
  {
    id: 'upper-primary',
    title: 'Upper Primary School',
    grades: 'Class VI to Class VIII',
    ages: 'Ages 11–14',
    accent: 'purple',
    description: 'Comprehensive academic grounding in General Science, Advanced Math, Social Sciences, Computer ICT Literacy, and Languages.',
    highlights: [
      'Science (Physics, Chemistry & Biology basics)',
      'ICT Computer Lab Practical Training',
      'Social Studies (History, Civics, Geography)',
      'Trilingual Proficiency: English, Hindi & Sanskrit',
    ],
    curriculumOverview: 'Prepares adolescent students with analytical skills, moral science, practical computer education on campus desktops, and sports participation.',
    schedule: '8:00 AM – 2:30 PM (Mon – Sat)',
  },
];
