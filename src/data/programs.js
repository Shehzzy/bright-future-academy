import { Baby, BookOpen, Microscope, GraduationCap } from 'lucide-react';

/** Academic programs. `id` doubles as the anchor on the Academics page. */
export const programs = [
  {
    id: 'early-years',
    title: 'Early Years / Preschool',
    icon: Baby,
    image: 'photo-1503454537195-1dcabb73ffb9',
    ages: 'Ages 3 – 5',
    grades: 'Playgroup – Kindergarten',
    accent: 'sun',
    short: 'Play-based learning that builds language, numbers, confidence and a lifelong love of discovery.',
    details:
      'Our Early Years programme follows a play-based curriculum in bright, safe classrooms. Children learn phonics, early maths and social skills through stories, music, outdoor play and hands-on activities, guided by caring teachers and assistants in every class.',
    highlights: ['Phonics & early literacy', 'Montessori-inspired activities', 'Outdoor & sensory play', '1 : 10 teacher ratio'],
  },
  {
    id: 'primary',
    title: 'Primary Education',
    icon: BookOpen,
    image: 'photo-1427504494785-3a9ca7044f45',
    ages: 'Ages 5 – 10',
    grades: 'Grades 1 – 5',
    accent: 'orange',
    short: 'Strong foundations in English, Maths, Science and Urdu with projects that make learning stick.',
    details:
      'In Primary, students build strong skills in reading, writing, mathematics and science while exploring the world through projects, computing, art and physical education. Regular reading programmes and maths challenges help every child grow in confidence.',
    highlights: ['English, Maths, Science & Urdu', 'Computing from Grade 1', 'Reading & library programme', 'Weekly clubs and sport'],
  },
  {
    id: 'middle',
    title: 'Middle School',
    icon: Microscope,
    image: 'photo-1577896851231-70ef18881754',
    ages: 'Ages 10 – 13',
    grades: 'Grades 6 – 8',
    accent: 'royal',
    short: 'Specialist teaching, lab science and leadership opportunities for growing, independent learners.',
    details:
      'Middle School introduces specialist subject teachers, laboratory science and structured study skills. Students take part in debates, science fairs and student council, developing independence, teamwork and leadership as they prepare for secondary studies.',
    highlights: ['Specialist subject teachers', 'Practical lab science', 'Study skills & mentoring', 'Student council & debate'],
  },
  {
    id: 'secondary',
    title: 'Secondary Education',
    icon: GraduationCap,
    image: 'photo-1523050854058-8df90110c9f1',
    ages: 'Ages 13 – 16',
    grades: 'Grades 9 – 10 (Matric / O Level)',
    accent: 'navy',
    short: 'Rigorous Matric and O Level preparation with career guidance and university readiness.',
    details:
      'Our Secondary programme offers Science and Computer Science streams with Matric and O Level pathways. Experienced examiners lead revision, mock exams and career counselling so students are ready for top colleges and universities.',
    highlights: ['Matric & O Level streams', 'Mock exams & revision clinics', 'Career & university counselling', 'Community service projects'],
  },
];
