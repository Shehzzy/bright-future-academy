import { useEffect, useId, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Loader2, CheckCircle2, AlertCircle, Navigation } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import FormField, { inputClass } from '../ui/FormField';
import { useForm } from '../../hooks/useForm';
import { validateContact } from '../../lib/validators';
import { submitContactMessage } from '../../lib/api';
import { contact } from '../../data/site';

const initial = { name: '', email: '', subject: '', message: '' };

function ContactForm() {
  const uid = useId();
  const doneRef = useRef(null);
  const form = useForm({ initial, validate: validateContact, onSubmit: submitContactMessage });
  const err = form.errorFor;
  const f = (name) => ({ ...form.field(name, uid), className: inputClass(err(name)) });

  useEffect(() => {
    if (form.status === 'success') doneRef.current?.focus();
  }, [form.status]);

  if (form.status === 'success') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="flex h-full flex-col items-center justify-center py-12 text-center outline-none">
        <span className="grid size-20 place-items-center rounded-3xl bg-royal text-white">
          <CheckCircle2 className="size-10" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-3xl font-extrabold text-navy">Message sent!</h3>
        <p className="mt-3 max-w-sm text-muted">Thank you for getting in touch. Our office will reply within one working day.</p>
        <Button variant="outline" className="mt-8" onClick={form.reset}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={(e) => form.handleSubmit(e, uid)} className="grid gap-5 sm:grid-cols-2">
      <h3 className="font-display text-2xl font-bold text-navy sm:col-span-2">Send us a message</h3>
      <FormField id={`${uid}name`} label="Name" error={err('name')} required>
        <input type="text" autoComplete="name" placeholder="Your name" {...f('name')} />
      </FormField>
      <FormField id={`${uid}email`} label="Email" error={err('email')} required>
        <input type="email" autoComplete="email" placeholder="you@example.com" {...f('email')} />
      </FormField>
      <FormField id={`${uid}subject`} label="Subject" error={err('subject')} required className="sm:col-span-2">
        <input type="text" placeholder="How can we help?" {...f('subject')} />
      </FormField>
      <FormField id={`${uid}message`} label="Message" error={err('message')} required className="sm:col-span-2">
        <textarea rows={5} placeholder="Write your message…" {...f('message')} />
      </FormField>
      {form.status === 'error' && (
        <p role="alert" className="flex items-center gap-2 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-700 sm:col-span-2">
          <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
          Sorry, your message could not be sent. Please try again.
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={form.status === 'submitting'} className="w-full sm:w-auto">
          {form.status === 'submitting' ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send message <Send className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

export default function ContactSection({ showTitle = true }) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapQuery)}`;
  const cards = [
    { icon: MapPin, title: 'Visit us', color: 'bg-royal text-white', body: <address className="not-italic">{contact.address}</address> },
    {
      icon: Phone,
      title: 'Call us',
      color: 'bg-sun text-navy',
      body: (
        <a href={contact.phoneHref} className="hover:text-royal">
          {contact.phone}
        </a>
      ),
    },
    {
      icon: Mail,
      title: 'Email us',
      color: 'bg-orange text-white',
      body: (
        <a href={`mailto:${contact.email}`} className="break-all hover:text-royal">
          {contact.email}
        </a>
      ),
    },
    {
      icon: Clock,
      title: 'Office hours',
      color: 'bg-navy text-sun',
      body: (
        <dl className="space-y-0.5">
          {contact.hours.map((h) => (
            <div key={h.days} className="flex flex-wrap gap-x-2">
              <dt className="text-muted">{h.days}:</dt>
              <dd>{h.time}</dd>
            </div>
          ))}
        </dl>
      ),
    },
  ];

  return (
    <Section id="contact-us" aria-labelledby={showTitle ? 'contact-title' : undefined} aria-label={showTitle ? undefined : 'Contact details and form'}>
      {showTitle && (
        <SectionTitle id="contact-title" align="center" eyebrow="Get in touch" title="We’d love to hear from you" highlight="hear from you" />
      )}

      <ul className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${showTitle ? 'mt-14' : ''}`}>
        {cards.map(({ icon: Icon, title, color, body }, i) => (
          <Reveal as="li" key={title} delay={i * 80} className="rounded-3xl border-2 border-slate-100 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
            <span className={`grid size-12 place-items-center rounded-2xl ${color}`}>
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold text-navy">{title}</h3>
            <div className="mt-1.5 text-[15px] font-medium text-ink">{body}</div>
          </Reveal>
        ))}
      </ul>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <Reveal className="relative min-h-[380px] overflow-hidden rounded-[2rem] border-2 border-slate-100">
          <iframe title={`Map showing ${contact.address}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full" />
          <a
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-royal shadow-card transition hover:bg-royal hover:text-white"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Get directions
          </a>
        </Reveal>
        <Reveal delay={120} className="rounded-[2rem] bg-sky/70 p-6 sm:p-10">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
