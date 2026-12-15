import Hero from '../components/sections/Hero';
import Intro from '../components/sections/Intro';
import ProgramsSection from '../components/sections/ProgramsSection';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Stats from '../components/sections/Stats';
import CampusLifeSection from '../components/sections/CampusLifeSection';
import AdmissionSteps from '../components/sections/AdmissionSteps';
import FacultySection from '../components/sections/FacultySection';
import NewsSection from '../components/sections/NewsSection';
import TestimonialsCarousel from '../components/sections/TestimonialsCarousel';
import CTASection from '../components/sections/CTASection';
import ContactSection from '../components/sections/ContactSection';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <Intro />
      <ProgramsSection />
      <WhyChooseUs />
      <Stats />
      <CampusLifeSection />
      <AdmissionSteps id="admissions-journey" />
      <FacultySection limit={4} id="leadership" />
      <NewsSection />
      <TestimonialsCarousel />
      <CTASection />
      <ContactSection />
    </>
  );
}
