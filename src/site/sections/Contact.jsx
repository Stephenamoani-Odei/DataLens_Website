import A from '../components/A.jsx';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Section from '../components/Section.jsx';
import Button from '../components/Button.jsx';
import { contact } from '../data/content.js';
import { services } from '../data/services.js';
import { products } from '../data/products.js';
import { enquirySchema } from '../lib/schemas.js';
import { emailHref, sendEnquiry } from '../lib/contact.js';
import { Mail } from 'lucide-react';
const inp = 'w-full rounded-lg border border-line bg-deep px-4 py-3 text-sm outline-none focus:border-bright aria-[invalid=true]:border-destructive';
function Field({ k, label, error, children }) {
  return <div><label className="mb-1 block text-sm" htmlFor={k}>{label}</label>{children}
    {error && <p id={`${k}-err`} role="alert" className="mt-1 text-xs text-destructive">{error.message}</p>}</div>;
}
export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: '', email: '', company: '', interest: '', message: '', website: '' },
  });
  const [status, setStatus] = useState(null);
  async function onSubmit(d) {
    setStatus(null);
    if (d.website) return;
    const url = import.meta.env.VITE_FORM_ENDPOINT;
    if (!url) return setStatus({ ok: false, m: 'Enquiry service is not configured yet. Please email us directly.' });
    try {
      await sendEnquiry(url, d);
      setStatus({ ok: true, m: 'Thank you. Your enquiry has been sent.' }); reset();
    } catch { setStatus({ ok: false, m: 'Something went wrong. Please try again or email us.' }); }
  }
  const aria = (k) => ({ id: k, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined });
  return (
    <Section id="contact" title="Have an Idea? Let's Build Something Great."
      intro="Whether you need a custom software solution, want to explore our products or have a technology challenge to solve, DataLens is ready to help.">
      <div className="grid gap-10 lg:grid-cols-5">
        <form data-r onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 rounded-2xl border border-line bg-panel p-6 lg:col-span-3">
          <input {...register('website')} tabIndex="-1" autoComplete="off" aria-hidden="true" className="hidden" />
          <Field k="name" label="Full name *" error={errors.name}><input {...aria('name')} {...register('name')} autoComplete="name" className={inp} /></Field>
          <Field k="email" label="Email address *" error={errors.email}><input {...aria('email')} {...register('email')} autoComplete="email" type="email" className={inp} /></Field>
          <Field k="company" label="Company name (optional)" error={errors.company}><input {...aria('company')} {...register('company')} autoComplete="organization" className={inp} /></Field>
          <Field k="interest" label="Service or product of interest" error={errors.interest}>
            <select {...aria('interest')} {...register('interest')} className={inp}><option value="">Select…</option>{[...services.map(s => s.title), ...products.map(p => p.name)].map(o => <option key={o}>{o}</option>)}</select></Field>
          <Field k="message" label="Project description *" error={errors.message}><textarea {...aria('message')} {...register('message')} rows="5" className={inp} /></Field>
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Submit Enquiry'}</Button>
          {status && <p role="status" className={`text-sm ${status.ok ? 'text-cyan' : 'text-destructive'}`}>{status.m}</p>}
        </form>
        <div data-r className="space-y-4 text-sm lg:col-span-2">
          <A href={emailHref(contact.email)} className="flex items-center gap-3 break-all hover:text-cyan"><Mail className="shrink-0 text-cyan" size={18} />{contact.email}</A>
          <div className="flex gap-4 pt-2 text-slate">{contact.socials.map(([l, h]) => <A key={l} href={h} className="hover:text-cyan">{l}</A>)}</div>
        </div>
      </div>
    </Section>
  );
}
