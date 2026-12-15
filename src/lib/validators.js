const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts 0300 1234567, +92 300 1234567, 051-1234567
const PHONE_RE = /^\+?[0-9][0-9\s-]{8,15}[0-9]$/;

export const isEmail = (v) => EMAIL_RE.test(v.trim());
export const isPhone = (v) => PHONE_RE.test(v.trim());

function name(v, label) {
  if (!v.trim()) return `Please enter ${label}.`;
  if (v.trim().length < 2) return `${label[0].toUpperCase()}${label.slice(1)} must be at least 2 characters.`;
  return null;
}

export function validateAdmission(v) {
  const e = {};
  const parent = name(v.parentName, 'the parent or guardian name');
  if (parent) e.parentName = parent;
  const student = name(v.studentName, 'the student name');
  if (student) e.studentName = student;
  if (!v.email.trim()) e.email = 'Please enter an email address.';
  else if (!isEmail(v.email)) e.email = 'Please enter a valid email address.';
  if (!v.phone.trim()) e.phone = 'Please enter a contact number.';
  else if (!isPhone(v.phone)) e.phone = 'Please enter a valid number, e.g. 0300 1234567.';
  if (!v.grade) e.grade = 'Please select the desired grade.';
  if (v.message.length > 1000) e.message = 'Message must be 1,000 characters or fewer.';
  return e;
}

export function validateContact(v) {
  const e = {};
  const n = name(v.name, 'your name');
  if (n) e.name = n;
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!isEmail(v.email)) e.email = 'Please enter a valid email address.';
  if (!v.subject.trim()) e.subject = 'Please enter a subject.';
  if (!v.message.trim()) e.message = 'Please enter your message.';
  else if (v.message.trim().length < 10) e.message = 'Message must be at least 10 characters.';
  return e;
}

export function validateNewsletter(v) {
  if (!v.email.trim()) return { email: 'Please enter your email.' };
  if (!isEmail(v.email)) return { email: 'Please enter a valid email.' };
  return {};
}
