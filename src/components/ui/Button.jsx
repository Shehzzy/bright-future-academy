import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const base =
  'group/btn inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-wide uppercase transition-all duration-300 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-sun disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]';

const variants = {
  primary: 'bg-royal text-white shadow-pop hover:-translate-y-0.5 hover:bg-royal-dark',
  sun: 'bg-sun text-navy hover:-translate-y-0.5 hover:bg-[#ffd54f] hover:shadow-[0_16px_30px_-12px_rgba(255,201,40,0.7)]',
  orange: 'bg-orange text-white hover:-translate-y-0.5 hover:bg-[#f06a0a]',
  navy: 'bg-navy text-white hover:-translate-y-0.5 hover:bg-navy-2',
  outline: 'border-2 border-royal/25 text-royal hover:border-royal hover:bg-royal hover:text-white',
  'outline-light': 'border-2 border-white/40 text-white hover:border-white hover:bg-white hover:text-navy',
  white: 'bg-white text-navy hover:-translate-y-0.5 hover:bg-sun',
};

const sizes = {
  sm: 'h-10 px-5 text-xs',
  md: 'h-12 px-7 text-[13px]',
  lg: 'h-14 px-8 text-sm',
};

/**
 * One button for the whole site:
 *  - `to`   → React Router <Link> (internal pages, supports "/page#anchor")
 *  - `href` → <a> (external, tel:, mailto:)
 *  - else   → <button>
 */
export default function Button({ to, href, variant = 'primary', size = 'md', withArrow = false, className = '', children, type = 'button', ...rest }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={2.5} />
      )}
    </>
  );
  if (to)
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
