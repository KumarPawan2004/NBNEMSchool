import { SchoolProgram } from '../types';

export const classesData: SchoolProgram[] = [
  {
    id: 'pre-primary',
    title: 'Pre-Primary Section',
    grades: 'Prep, Nursery, LKG & UKG',
    ages: 'Ages 3–5',
    accent: 'blue',
    description: 'Foundational play-way learning fostering alphabet discovery, early numeracy, spoken English, and social development.',
    highlights: [
      'Interactive English & Phonetics',
      'Early Numeracy & Counting',
      'Storytelling, Hindi & Sanskrit Rhymes',
      'Drawing, Play & Motor Skills',
    ],
    curriculumOverview: 'Builds confidence in English conversational basics and foundational habits in a safe, caring CBSE-aligned classroom environment.',
    schedule: '8:30 AM – 1:00 PM (Mon – Sat)',
  },
  {
    id: 'primary-school',
    title: 'Primary School',
    grades: 'Class I to Class V',
    ages: 'Ages 6–10',
    accent: 'green',
    description: 'Structured CBSE English medium education building reading fluency, mathematics, environmental studies, Hindi, and Sanskrit.',
    highlights: [
      'English Reader, Grammar & Writing',
      'Mathematics & Problem Solving',
      'Environmental Studies (EVS)',
      'Hindi & Sanskrit Foundations',
    ],
    curriculumOverview: 'Focuses on conceptual understanding, disciplined study habits, regular reading, and interactive learning across all five grades.',
    schedule: '8:00 AM – 2:00 PM (Mon – Sat)',
  },
  {
    id: 'middle-secondary',
    title: 'Middle & Secondary',
    grades: 'Class VI to Class X',
    ages: 'Ages 11–16',
    accent: 'purple',
    description: 'Comprehensive CBSE preparation in Science, Mathematics, Social Studies, Languages, and Computer ICT education up to Class X.',
    highlights: [
      'Science & Mathematics (CBSE)',
      'ICT Computer Lab Training',
      'Social Science (History, Civics, Geography)',
      'Class X Board Exam Preparation',
    ],
    curriculumOverview: 'Prepares students for academic excellence and CBSE Class X board examinations with structured revision, practical learning, and guidance.',
    schedule: '8:00 AM – 2:30 PM (Mon – Sat)',
  },
];
