import { useState } from 'react';
import { FileCheck2, ChevronDown } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import SectionTitle from '../components/ui/SectionTitle';
import Reveal from '../components/ui/Reveal';
import AdmissionSteps from '../components/sections/AdmissionSteps';
import AdmissionForm from '../components/sections/AdmissionForm';
import CTASection from '../components/sections/CTASection';
import { admissionInfo } from '../data/site';
import { usePageTitle } from '../hooks/usePageTitle';

function Faq({ item, open, onToggle, id }) {
  return (
    <li className={`rounded-3xl border-2 transition-colors ${open ? 'border-royal/30 bg-sky/50' : 'border-slate-100 bg-white'}`}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          className="flex w-full items-center justify-between gap-4 p-6 text-left font-display text-lg font-bold text-navy focus-visible:outline-3 focus-visible:outline-sun"
        >
          {item.q}
          <ChevronDown className={`size-5 shrink-0 text-royal transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-panel`} hidden={!open} className="px-6 pb-6 leading-relaxed text-muted">
        {item.a}
      </div>
    </li>
  );
}

export default function Admissions() {
  usePageTitle('Admissions');
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <PageHeader
        title="Admissions"
        intro="We welcome families who value curiosity, kindness and a love of learning. Here’s everything you need to join us."
        image="photo-1427504494785-3a9ca7044f45"
        crumbs={[{ label: 'Admissions' }]}
      />
      <AdmissionSteps id="process" applyTo="#apply" />

      <Section aria-labelledby="req-title" className="!pt-0" containerClassName="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle id="req-title" eyebrow="Requirements" eyebrowColor="orange" title="Documents you’ll need" highlight="need" />
          <Reveal as="ul" delay={150} className="mt-8 space-y-3">
            {admissionInfo.requirements.map((r) => (
              <li key={r} className="flex items-center gap-3 rounded-2xl border-2 border-slate-100 p-4 font-semibold text-navy">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-soft text-orange">
                  <FileCheck2 className="size-5" aria-hidden="true" />
                </span>
                {r}
              </li>
            ))}
          </Reveal>
        </div>
        <div id="faq">
          <SectionTitle eyebrow="FAQs" title="Common questions" highlight="questions" />
          <ul className="mt-8 space-y-3">
            {admissionInfo.faqs.map((item, i) => (
              <Faq key={item.q} id={`faq-${i}`} item={item} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
            ))}
          </ul>
        </div>
      </Section>

      <AdmissionForm />
      <CTASection />
    </>
  );
}
