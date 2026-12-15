import { useEffect, useId, useRef } from 'react';
import { CheckCircle2, Loader2, AlertCircle, Send } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import FormField, { inputClass, SELECT_ARROW } from '../ui/FormField';
import { useForm } from '../../hooks/useForm';
import { validateAdmission } from '../../lib/validators';
import { submitAdmissionInquiry } from '../../lib/api';
import { grades, admissionInfo, contact } from '../../data/site';

const initial = { parentName: '', studentName: '', email: '', phone: '', grade: '', previousSchool: '', message: '' };

export default function AdmissionForm() {
  const uid = useId();
  const doneRef = useRef(null);
  const form = useForm({ initial, validate: validateAdmission, onSubmit: submitAdmissionInquiry });
  const err = form.errorFor;
  const f = (name) => ({ ...form.field(name, uid), className: inputClass(err(name)) });

  useEffect(() => {
    if (form.status === 'success') doneRef.current?.focus();
  }, [form.status]);

  return (
    <Section id="apply" aria-labelledby="apply-title" className="bg-sky/60" containerClassName="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      {/* Info column */}
      <div>
        <SectionTitle
          id="apply-title"
          eyebrow="Admission inquiry"
          title="Start your application"
          highlight="application"
          intro="Complete this short inquiry and our admissions team will contact you within two working days to arrange a campus visit."
        />
        <Reveal delay={200} className="mt-10 rounded-3xl bg-white p-7 shadow-card">
          <h3 className="font-display text-lg font-bold text-navy">Key dates</h3>
          <dl className="mt-4 divide-y divide-slate-100">
            {admissionInfo.dates.map((d) => (
              <div key={d.label} className="flex justify-between gap-4 py-3 text-sm">
                <dt className="text-muted">{d.label}</dt>
                <dd className="text-right font-semibold text-navy">{d.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted">
            Questions? Email{' '}
            <a href={`mailto:${contact.admissionsEmail}`} className="font-semibold break-all text-royal hover:underline">
              {contact.admissionsEmail}
            </a>
          </p>
        </Reveal>
      </div>

      {/* Form column */}
      <Reveal delay={150} className="rounded-[2rem] bg-white p-6 shadow-card sm:p-10">
        {form.status === 'success' ? (
          <div ref={doneRef} tabIndex={-1} role="status" className="flex flex-col items-center py-10 text-center outline-none">
            <span className="grid size-20 place-items-center rounded-3xl bg-sun text-navy">
              <CheckCircle2 className="size-10" aria-hidden="true" />
            </span>
            <h3 className="mt-6 font-display text-3xl font-extrabold text-navy">Inquiry received!</h3>
            <p className="mt-3 max-w-md leading-relaxed text-muted">
              Thank you. Our admissions team will contact you within two working days to arrange your campus visit.
            </p>
            {form.result?.reference && (
              <p className="mt-5 rounded-2xl bg-sky px-5 py-3 font-semibold text-royal">
                Reference number: <span className="font-display">{form.result.reference}</span>
              </p>
            )}
            <Button variant="outline" className="mt-8" onClick={form.reset}>
              Submit another inquiry
            </Button>
          </div>
        ) : (
          <form noValidate onSubmit={(e) => form.handleSubmit(e, uid)} className="grid gap-6 sm:grid-cols-2">
            <FormField id={`${uid}parentName`} label="Parent / guardian name" error={err('parentName')} required>
              <input type="text" autoComplete="name" placeholder="e.g. Sadia Rauf" {...f('parentName')} />
            </FormField>
            <FormField id={`${uid}studentName`} label="Student name" error={err('studentName')} required>
              <input type="text" autoComplete="off" placeholder="e.g. Ali Rauf" {...f('studentName')} />
            </FormField>
            <FormField id={`${uid}email`} label="Email address" error={err('email')} required>
              <input type="email" autoComplete="email" placeholder="you@example.com" {...f('email')} />
            </FormField>
            <FormField id={`${uid}phone`} label="Contact number" error={err('phone')} required>
              <input type="tel" autoComplete="tel" inputMode="tel" placeholder="0300 1234567" {...f('phone')} />
            </FormField>
            <FormField id={`${uid}grade`} label="Desired grade" error={err('grade')} required>
              <select {...f('grade')} style={SELECT_ARROW} className={`${inputClass(err('grade'))} cursor-pointer appearance-none pr-11`}>
                <option value="">Select a grade</option>
                {grades.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField id={`${uid}previousSchool`} label="Previous school" error={err('previousSchool')}>
              <input type="text" placeholder="If applicable" {...f('previousSchool')} />
            </FormField>
            <FormField id={`${uid}message`} label="Additional message" error={err('message')} className="sm:col-span-2">
              <textarea rows={4} maxLength={1000} placeholder="Anything you would like us to know?" {...f('message')} />
            </FormField>

            {form.status === 'error' && (
              <p role="alert" className="flex items-center gap-2 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-700 sm:col-span-2">
                <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
                Sorry, we couldn’t send your inquiry. Please try again or call {contact.phone}.
              </p>
            )}

            <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted">
                Fields marked <span className="text-orange">*</span> are required.
              </p>
              <Button type="submit" size="lg" disabled={form.status === 'submitting'} className="w-full sm:w-auto">
                {form.status === 'submitting' ? (
                  <>
                    <Loader2 className="size-5 animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    Submit inquiry <Send className="size-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </Reveal>
    </Section>
  );
}
