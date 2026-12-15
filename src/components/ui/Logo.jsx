import { Link } from 'react-router-dom';
import { school } from '../../data/site';

export function LogoMark({ className = 'size-11' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#1f4fd6" />
      <circle cx="24" cy="27" r="8" fill="#ffc928" />
      <path d="M24 9v5M11 15l3.5 3.5M37 15l-3.5 3.5M6 27h5M37 27h5" stroke="#ffc928" strokeWidth="3" strokeLinecap="round" />
      <rect x="6" y="35" width="36" height="5" rx="2.5" fill="#fff" />
    </svg>
  );
}

export default function Logo({ light = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${school.name} home`}
      className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-sun"
    >
      <span className="transition-transform duration-500 group-hover:rotate-[-8deg]">
        <LogoMark />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
          Bright Future
        </span>
        <span className={`mt-1 block text-[10px] font-bold tracking-[0.28em] uppercase ${light ? 'text-sun' : 'text-orange'}`}>Academy</span>
      </span>
    </Link>
  );
}
