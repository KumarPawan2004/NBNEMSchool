import { GalleryImage } from '../types';

export const galleryCategories = [
  'All',
  'Campus',
  'Classroom',
  'Sports',
  'Events',
  'Digital Learning',
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export const galleryData: GalleryImage[] = [
  {
    id: 'gal-1',
    title: 'School Building & Main Campus',
    caption: 'Two dedicated private school building blocks with spacious classrooms and boundary wall in Rajiv Nagar, Chanho.',
    category: 'Campus',
    src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop&q=80',
    alt: 'Nav Bharat Nirman school building and campus grounds in Chanho, Ranchi',
  },
  {
    id: 'gal-2',
    title: 'Interactive English Medium Classroom',
    caption: 'Students engaged in English reading and handwriting exercises with dedicated subject teacher.',
    category: 'Classroom',
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80',
    alt: 'Students learning attentively inside a bright classroom',
  },
  {
    id: 'gal-3',
    title: 'Campus ICT Computer Lab',
    caption: 'Students gaining practical computer skills on our 7 functional desktop systems and laptops.',
    category: 'Digital Learning',
    src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
    alt: 'Students learning computer operations in the school ICT laboratory',
  },
  {
    id: 'gal-4',
    title: 'Morning Assembly & Moral Science',
    caption: 'Daily morning prayer, pledge, news reading, and physical exercises on the school grounds.',
    category: 'Events',
    src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&auto=format&fit=crop&q=80',
    alt: 'School assembly with students standing in disciplined rows',
  },
  {
    id: 'gal-5',
    title: 'Playground Sports & Activities',
    caption: 'Co-educational outdoor games and athletic exercises on the campus playground.',
    category: 'Sports',
    src: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&auto=format&fit=crop&q=80',
    alt: 'Students playing games in the school sports playground',
  },
  {
    id: 'gal-6',
    title: 'Campus Library & Reading Corner',
    caption: 'Students exploring Hindi, English, and general knowledge books from our collection.',
    category: 'Classroom',
    src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&auto=format&fit=crop&q=80',
    alt: 'School library with reference books for primary and upper primary students',
  },
  {
    id: 'gal-7',
    title: 'Annual Independence Day Celebration',
    caption: 'Flag hoisting ceremony and student patriotic performances with community elders.',
    category: 'Events',
    src: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800&auto=format&fit=crop&q=80',
    alt: 'Students celebrating national festivals with patriotic fervor',
  },
  {
    id: 'gal-8',
    title: 'Clean Drinking Water & Solar Energy',
    caption: 'Sustainable rural school infrastructure featuring clean drinking water and solar power.',
    category: 'Campus',
    src: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&auto=format&fit=crop&q=80',
    alt: 'Eco-friendly school infrastructure with clean water and solar facilities',
  },
];
