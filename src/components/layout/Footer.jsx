import { useId } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import Container from '../ui/Container';
import Logo from '../ui/Logo';
import SocialIcon from '../ui/SocialIcon';
import { Ring, Squiggle } from '../ui/Shapes';
import { school, navLinks, contact, socials } from '../../data/site';
import { programs } from '../../data/programs';
import { useForm } from '../../hooks/useForm';
import { validateNewsletter } from '../../lib/validators';
import { subscribeNewsletter } from '../../lib/api';

function Newsletter() {
  const uid = useId();
  const form = useForm({
    initial: { email: '' },
    validate: validateNewsletter,
    onSubmit: (v) => subscribeNewsletter(v.email),
  });
  const err = form.errorFor('email');

  if (form.status === 'success') {
    return (
      <p role="status" className="flex items-center gap-2 rounded-2xl bg-white/10 p-4 text-sm font-semibold">
        <CheckCircle2 className="size-5 shrink-0 text-sun" aria-hidden="true" />
        Thanks for subscribing! Look out for our monthly newsletter.
      </p>
    );
  }

  return (
    <form noValidate onSubmit={(e) => form.handleSubmit(e, uid)}>
      <label htmlFor={`${uid}email`} className="sr-only">
        Email address
      </label>
      <div className="flex rounded-full bg-white p-1.5 focus-within:ring-4 focus-within:ring-sun/40">
        <input
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          {...form.field('email', uid)}
          className="min-w-0 flex-1 rounded-full bg-transparent px-4 text-base text-ink outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={form.status === 'submitting'}
          aria-label="Subscribe to newsletter"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-sun text-navy transition hover:bg-orange hover:text-white focus-visible:outline-3 focus-visible:outline-royal disabled:opacity-60"
        >
          {form.status === 'submitting' ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Send className="size-5" aria-hidden="true" />}
        </button>
      </div>
      {err && (
        <p id={`${uid}email-error`} className="mt-2 text-sm font-medium text-orange">
          {err}
        </p>
      )}
      {form.status === 'error' && (
        <p role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-orange">
          <AlertCircle className="size-4" aria-hidden="true" /> Subscription failed. Please try again.
        </p>
      )}
    </form>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const heading = 'font-display text-lg font-bold text-white';
  const link = 'text-white/70 transition-colors hover:text-sun';

  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="flex h-2">
        <span className="flex-1 bg-royal" />
        <span className="flex-1 bg-sun" />
        <span className="flex-1 bg-orange" />
      </div>
      <Ring className="absolute -right-24 -bottom-24 -z-10 size-80 text-white/5" />

      <Container className="py-16 md:py-20">
        {/* Newsletter band */}
        <div className="grid items-center gap-8 rounded-3xl bg-royal p-8 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Stay in the loop</h2>
            <p className="mt-2 text-white/80">News, events and admission updates, once a month. No spam, ever.</p>
          </div>
          <Newsletter />
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs leading-relaxed text-white/70">{school.description}</p>
            <Squiggle className="mt-6 w-20 text-sun" />
            <ul className="mt-6 flex gap-3" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${school.name} on ${s.name} (opens in a new tab)`}
                    className="grid size-11 place-items-center rounded-xl bg-white/10 transition-all hover:-translate-y-1 hover:bg-sun hover:text-navy focus-visible:outline-3 focus-visible:outline-sun"
                  >
                    <SocialIcon name={s.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className={heading}>Quick links</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>Academics</h2>
            <ul className="mt-5 space-y-3">
              {programs.map((p) => (
                <li key={p.id}>
                  <Link to={`/academics#${p.id}`} className={link}>
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className={`${heading} mt-8`}>Admissions</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/admissions#process" className={link}>
                  Admission process
                </Link>
              </li>
              <li>
                <Link to="/admissions#apply" className={link}>
                  Inquiry form
                </Link>
              </li>
              <li>
                <Link to="/admissions#faq" className={link}>
                  Admission FAQs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={heading}>Contact us</h2>
            <ul className="mt-5 space-y-4 text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-sun" aria-hidden="true" />
                <address className="not-italic">{contact.address}</address>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-sun" aria-hidden="true" />
                <a href={contact.phoneHref} className="hover:text-sun">
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-sun" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="break-all hover:text-sun">
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-sun" aria-hidden="true" />
                <span>
                  Mon–Fri 8:00 AM – 3:00 PM
                  <br />
                  Sat 9:00 AM – 1:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-sm text-white/60 sm:flex-row">
          <p>
            © {year} {school.name}. All rights reserved.
          </p>
          <p>{school.motto}</p>
        </Container>
      </div>
    </footer>
  );
}
