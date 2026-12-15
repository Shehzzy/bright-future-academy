import Img from '../ui/Img';

const roleColors = ['bg-royal text-white', 'bg-sun text-navy', 'bg-orange text-white'];

export default function FacultyCard({ person, index = 0 }) {
  return (
    <article className="group h-full rounded-3xl border-2 border-slate-100 bg-white p-3 transition-all duration-500 hover:-translate-y-1.5 hover:border-royal/30 hover:shadow-card">
      <div className="relative aspect-[4/4.4] overflow-hidden rounded-2xl bg-sky">
        <Img
          src={person.image}
          alt={`Portrait of ${person.name}`}
          width={600}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-bold ${roleColors[index % roleColors.length]}`}>
          {person.role}
        </span>
      </div>
      <div className="p-4 pt-5">
        <h3 className="font-display text-xl font-bold text-navy">{person.name}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{person.intro}</p>
      </div>
    </article>
  );
}
