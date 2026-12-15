import { Star } from 'lucide-react';

export default function Stars({ rating = 5, max = 5 }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`Rated ${rating} out of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <Star key={i} aria-hidden="true" className={`size-[18px] ${i < rating ? 'fill-sun text-sun' : 'text-slate-200'}`} />
      ))}
    </div>
  );
}
