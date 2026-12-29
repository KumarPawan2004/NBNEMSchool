export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

export interface SchoolStatistic {
  value: string;
  label: string;
  description?: string;
}

export interface SchoolProgram {
  id: string;
  title: string;
  grades: string;
  ages: string;
  accent: 'blue' | 'green' | 'purple';
  description: string;
  highlights: string[];
  curriculumOverview?: string;
  schedule?: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  qualification: string;
  experience: string;
  philosophy: string;
  image: string;
  badge: string;
  department: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: 'Administration' | 'Student Support' | 'Faculty Leadership' | 'Operations';
  email: string;
  phone?: string;
  avatar: string;
  bio?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  caption: string;
  category: 'Campus' | 'Classroom' | 'Sports' | 'Events' | 'Digital Learning';
  src: string;
  alt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: 'Academic' | 'Events' | 'Activities' | 'Community';
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  image: string;
  imageAlt: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface SchoolLeadership {
  headMaster: {
    name: string;
    designation: string;
  };
  respondent: {
    name: string;
    designation: string;
  };
}

export interface AdministrativeDetails {
  district: string;
  block: string;
  panchayat: string;
  village: string;
  assemblyConstituency: string;
  parliamentaryConstituency: string;
  pinCode: string;
}

export interface StudentStatistics {
  total: string;
  description: string;
}

export interface FacultyStatistics {
  total: string;
  postgraduate: number;
  description: string;
}

export interface SchoolConfig {
  name: string;
  alternativeName: string;
  shortName: string;
  tagline: string;
  established: string;
  board: string;
  schoolType: string;
  category: string;
  campusType: string;
  mediumOfInstruction: string;
  additionalLanguages: string[];
  classesOffered: string;
  classrooms: string;
  building: string;
  logo: string;
  address: string;
  adminDetails: AdministrativeDetails;
  phone: string;
  email: string;
  officeHours: string;
  admissionHours: string;
  leadership: SchoolLeadership;
  studentStats: StudentStatistics;
  facultyStats: FacultyStatistics;
  vision: string;
  visionLong: string;
  mission: string;
  whyChoose: string[];
  facilities: string[];
  infrastructure: string[];
  digitalLearning: string[];
  classesList: string[];
  stats: SchoolStatistic[];
  keywords: string[];
  socialLinks: SocialLink[];
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: string;
  subject: string;
  message: string;
  consent: boolean;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  inquiryType?: string;
  subject?: string;
  message?: string;
  consent?: string;
}
