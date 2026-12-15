/**
 * Sample news & events. In production, load these from your CMS/API —
 * see lib/api.js (fetchNews / fetchNewsBySlug).
 * Dates are ISO strings (YYYY-MM-DD).
 */
export const events = [
  {
    slug: 'annual-sports-day-2026',
    title: 'Annual Sports Day Brings the Whole School Together',
    category: 'Sports',
    date: '2026-11-28',
    image: 'photo-1461896836934-ffe607ba8211',
    excerpt: 'Races, relays and a thrilling tug-of-war final made this year’s Sports Day our biggest yet.',
    body: [
      'More than 900 students took part in this year’s Annual Sports Day, competing across track events, relays, long jump and team games. Parents filled the stands to cheer on four houses competing for the championship trophy.',
      'Blue House won the overall title after a close finish in the final relay, while Grade 9 student Hamza Ali broke the school 100m record. The day ended with a friendly parents’ race and a prize ceremony led by our Principal.',
      'Thank you to our PE department, volunteers and every family who joined us.',
    ],
  },
  {
    slug: 'science-innovation-exhibition',
    title: 'Science & Innovation Exhibition Showcases Young Inventors',
    category: 'Academics',
    date: '2026-11-12',
    image: 'photo-1532094349884-543bc11b234d',
    excerpt: 'From solar cars to water filters, students presented 120 projects to judges and families.',
    body: [
      'Our Science & Innovation Exhibition featured 120 student projects covering renewable energy, robotics, environmental science and health.',
      'Judges from local universities awarded first place to a Grade 8 team for their low-cost water purification system. Several projects will now represent the school at the inter-school science fair.',
    ],
  },
  {
    slug: 'independence-day-celebration',
    title: 'Independence Day Celebrated with Pride and Colour',
    category: 'Culture',
    date: '2026-08-14',
    image: 'photo-1488521787991-ed7bbaae773c',
    excerpt: 'Flag hoisting, national songs and tableaux filled the campus with green and white.',
    body: [
      'The school community gathered for flag hoisting, followed by national songs, speeches and tableaux performed by students from every section.',
      'Our junior students decorated classrooms in green and white, while senior students organised an art exhibition celebrating the nation’s history and heroes.',
    ],
  },
  {
    slug: 'parent-teacher-meeting-term-2',
    title: 'Parent-Teacher Meeting: Term 2 Schedule Announced',
    category: 'Announcements',
    date: '2026-12-20',
    image: 'photo-1524178232363-1fb2b075b655',
    excerpt: 'Meet your child’s teachers to discuss progress, goals and support for the new term.',
    body: [
      'Our Term 2 Parent-Teacher Meeting will take place on Saturday 20 December from 9:00 AM to 1:00 PM.',
      'Report cards will be shared during the meeting. Parents can book a preferred time slot through the school office or the parent portal.',
    ],
  },
  {
    slug: 'annual-graduation-ceremony',
    title: 'Class of 2026 Celebrates at Annual Graduation Ceremony',
    category: 'Events',
    date: '2026-06-05',
    image: 'photo-1627556704290-2b1f5853ff78',
    excerpt: 'We said a proud farewell to our graduates as they head to leading colleges.',
    body: [
      'Families, teachers and friends gathered to celebrate the Class of 2026. Graduates received certificates and awards for academic achievement, leadership and community service.',
      'Our valedictorian thanked teachers for “helping us believe in ourselves.” We wish all our graduates every success in the next chapter.',
    ],
  },
  {
    slug: 'inter-school-debate-champions',
    title: 'Debate Team Wins Inter-School Championship',
    category: 'Achievements',
    date: '2026-10-22',
    image: 'photo-1427504494785-3a9ca7044f45',
    excerpt: 'Our senior debaters took the top prize against 18 schools from across the city.',
    body: [
      'The senior debate team won the city inter-school championship, defeating 18 schools on the motion “Technology does more good than harm in education.”',
      'Grade 10 student Ayesha Noor was named Best Speaker of the tournament.',
    ],
  },
];

export const newsCategories = ['All', ...new Set(events.map((e) => e.category))];
