import PageHeader from '../components/ui/PageHeader';
import ContactSection from '../components/sections/ContactSection';
import CTASection from '../components/sections/CTASection';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Contact() {
  usePageTitle('Contact');
  return (
    <>
      <PageHeader
        title="Contact us"
        intro="Questions about admissions, academics or a campus visit? Our friendly office team is here to help."
        image="photo-1497633762265-9d179a990aa6"
        crumbs={[{ label: 'Contact' }]}
      />
      <ContactSection showTitle={false} />
      <CTASection />
    </>
  );
}
