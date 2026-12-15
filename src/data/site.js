/**
 * School-wide information. Everything here is DEMONSTRATION CONTENT —
 * replace with the school's real details before going live.
 */
import {
  GraduationCap,
  FlaskConical,
  Lightbulb,
  Trophy,
  Palette,
  ShieldCheck,
  Users,
  HeartHandshake,
  Sparkles,
  Building2,
  Send,
  MapPinned,
  ClipboardCheck,
  Rocket,
  Target,
  Eye,
  Gem,
} from 'lucide-react';

export const school = {
  name: 'Bright Future Academy',
  short: 'BFA',
  motto: 'Learn · Explore · Achieve',
  description:
    'A forward-thinking school from early years to secondary, where academic excellence, creativity and character grow together.',
  founded: 2000,
};

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/campus-life', label: 'Campus Life' },
  { to: '/news', label: 'News & Events' },
  { to: '/contact', label: 'Contact' },
];

export const hero = {
  image: 'photo-1503676260728-1c00da094a0b',
  imageAlt: 'Students working together at a classroom table',
  secondaryImage: 'photo-1588072432836-e10032774350',
  secondaryAlt: 'Young student smiling with books',
  eyebrow: 'Admissions open for 2027–28',
  title: ['Where young minds grow into', 'great futures.'],
  sub: 'Discover a learning environment where curiosity is encouraged, creativity is celebrated and every student is inspired to achieve their full potential.',
  badges: [
    { icon: Trophy, value: '98%', label: 'Board exam pass rate' },
    { icon: GraduationCap, value: 'A+', label: 'School rating' },
  ],
};

export const intro = {
  image: 'photo-1509062522246-3755977927d7',
  secondaryImage: 'photo-1532094349884-543bc11b234d',
  title: ['More than education.', 'A foundation for life.'],
  body: [
    'At Bright Future Academy we believe school should prepare children for life, not just for exams. Our approach blends strong academics with creativity, curiosity and character, so every student leaves us confident, responsible and ready for the world.',
    'Small class sizes, caring teachers and modern facilities mean every child is known, challenged and supported to do their best.',
  ],
  points: [
    { icon: Users, text: 'Experienced, caring educators' },
    { icon: Lightbulb, text: 'Student-centred learning' },
    { icon: Building2, text: 'Modern educational facilities' },
    { icon: HeartHandshake, text: 'Character development' },
    { icon: Sparkles, text: '30+ extracurricular activities' },
  ],
};

export const features = [
  {
    icon: GraduationCap,
    title: 'Qualified & Experienced Teachers',
    text: 'Subject specialists with professional teaching qualifications and ongoing training.',
    color: 'royal',
  },
  {
    icon: FlaskConical,
    title: 'Modern Science & Computer Labs',
    text: 'Fully equipped physics, chemistry, biology and computing labs for hands-on learning.',
    color: 'orange',
  },
  {
    icon: Lightbulb,
    title: 'Interactive Learning Environment',
    text: 'Smart classrooms, project work and discussion that keep students curious and engaged.',
    color: 'sun',
  },
  {
    icon: Trophy,
    title: 'Sports & Physical Development',
    text: 'Football, cricket, basketball, athletics and swimming, coached by trained staff.',
    color: 'royal',
  },
  {
    icon: Palette,
    title: 'Creative Arts & Activities',
    text: 'Art, music, drama and debate that help students find their voice and confidence.',
    color: 'orange',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Supportive Campus',
    text: 'Secure, CCTV-monitored campus with a full-time nurse and pastoral care team.',
    color: 'sun',
  },
];

/** Demonstration figures — replace with the school's real statistics. */
export const stats = [
  { value: 1200, suffix: '+', label: 'Happy Students' },
  { value: 80, suffix: '+', label: 'Qualified Teachers' },
  { value: 25, suffix: '+', label: 'Years of Excellence' },
  { value: 30, suffix: '+', label: 'Extracurricular Activities' },
];

export const admissionSteps = [
  { icon: Send, title: 'Submit Admission Inquiry', text: 'Fill in the short online inquiry form. It takes less than five minutes.' },
  { icon: MapPinned, title: 'Visit Our Campus', text: 'Tour the school, meet our teachers and ask any questions you have.' },
  { icon: ClipboardCheck, title: 'Complete Registration', text: 'Submit documents and complete a friendly age-appropriate assessment.' },
  { icon: Rocket, title: 'Begin Your Learning Journey', text: 'Welcome aboard! Orientation week helps every new student settle in.' },
];

export const grades = [
  'Playgroup',
  'Nursery',
  'Kindergarten',
  ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`),
];

export const missionVision = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To provide a challenging, caring learning environment where every student develops the knowledge, skills and values to succeed and contribute to society.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To be a leading school known for nurturing confident, curious and compassionate young people who shape a brighter future.',
  },
  {
    icon: Gem,
    title: 'Our Values',
    text: 'Respect, integrity, curiosity, resilience and kindness guide everything we do, inside and outside the classroom.',
  },
];

export const milestones = [
  { year: '2000', text: 'Bright Future Academy opens with 120 students and 12 teachers.' },
  { year: '2008', text: 'Secondary wing and first science laboratories completed.' },
  { year: '2015', text: 'New sports complex and computer labs inaugurated.' },
  { year: '2021', text: 'Smart classrooms introduced across every grade.' },
  { year: '2025', text: 'Celebrated 25 years and 1,200+ students on roll.' },
];

export const admissionInfo = {
  requirements: [
    'Copy of birth certificate or B-Form',
    'Two recent passport-size photographs',
    'Previous school report card (Grade 1 onwards)',
    'School leaving certificate (Grade 2 onwards)',
    'Copy of parent/guardian CNIC',
  ],
  dates: [
    { label: 'Applications open', value: '1 January 2027' },
    { label: 'Campus tours', value: 'Every Saturday, 10 AM' },
    { label: 'Assessments', value: 'February – March 2027' },
    { label: 'Session begins', value: 'August 2027' },
  ],
  faqs: [
    {
      q: 'What is the age requirement for Playgroup?',
      a: 'Children should be at least 2 years and 6 months old by 1 August of the admission year.',
    },
    {
      q: 'Is there an entrance assessment?',
      a: 'Early Years children have an informal play-based interaction. From Grade 1, students take a short assessment in English, Mathematics and Urdu.',
    },
    {
      q: 'Do you offer transport?',
      a: 'Yes. Our school buses cover most sectors of the city with trained drivers and an attendant on every route.',
    },
    {
      q: 'Are scholarships available?',
      a: 'Merit and need-based scholarships are available from Grade 6. Ask our admissions office for details.',
    },
  ],
};

export const contact = {
  address: 'Plot 12, Street 7, Sector F-8/3, Islamabad, Pakistan',
  mapQuery: 'Sector F-8 Islamabad',
  phone: '+92 51 1234567',
  phoneHref: 'tel:+92511234567',
  email: 'info@brightfutureacademy.edu.pk',
  admissionsEmail: 'admissions@brightfutureacademy.edu.pk',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 3:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 1:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
};

export const socials = [
  { name: 'Facebook', href: 'https://facebook.com/' },
  { name: 'Instagram', href: 'https://instagram.com/' },
  { name: 'YouTube', href: 'https://youtube.com/' },
  { name: 'LinkedIn', href: 'https://linkedin.com/' },
];

