/**
 * Mock API layer. Every function returns a Promise so components already
 * handle loading and error states. To connect a real backend, replace the
 * bodies with fetch() calls — components do not need to change.
 *
 *   export async function fetchNews() {
 *     const res = await fetch(`${import.meta.env.VITE_API_URL}/news`);
 *     if (!res.ok) throw new Error('Could not load news');
 *     return res.json();
 *   }
 */
import { events } from '../data/events';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (label, data) => import.meta.env.DEV && console.info(`[BFA mock API] ${label}`, data);

/** News, newest first. */
export async function fetchNews() {
  await wait(700);
  return [...events].sort((a, b) => b.date.localeCompare(a.date));
}

export async function fetchNewsBySlug(slug) {
  await wait(400);
  const item = events.find((e) => e.slug === slug);
  if (!item) {
    const err = new Error('Article not found');
    err.status = 404;
    throw err;
  }
  return item;
}

export async function submitAdmissionInquiry(data) {
  await wait(1200);
  log('Admission inquiry', data);
  return { reference: `ADM-${Date.now().toString(36).toUpperCase().slice(-6)}` };
}

export async function submitContactMessage(data) {
  await wait(1000);
  log('Contact message', data);
  return { ok: true };
}

export async function subscribeNewsletter(email) {
  await wait(800);
  log('Newsletter subscription', email);
  return { ok: true };
}
