import { Quote } from 'lucide-react';
import Img from '../ui/Img';
import Stars from '../ui/Stars';

export default function TestimonialCard({ item }) {
  return (
    <figure className="relative flex h-full flex-col rounded-3xl bg-white p-8 shadow-card sm:p-10">
      <span aria-hidden="true" className="absolute -top-5 left-8 grid size-12 place-items-center rounded-2xl bg-sun text-navy">
        <Quote className="size-6 fill-current" />
      </span>
      <Stars rating={item.rating} />
      <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink">“{item.quote}”</blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-slate-100 pt-6">
        <Img src={item.image} alt="" width={160} sizes="56px" className="size-14 rounded-2xl object-cover" />
        <span>
          <span className="block font-display text-lg font-bold text-navy">{item.name}</span>
          <span className="block text-sm text-muted">{item.relation}</span>
        </span>
      </figcaption>
    </figure>
  );
}
