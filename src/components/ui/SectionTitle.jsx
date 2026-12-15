import Reveal from './Reveal';

const eyebrowColors = {
  royal: 'bg-sky text-royal',
  sun: 'bg-sun-soft text-[#9a6b00]',
  orange: 'bg-orange-soft text-[#c24e00]',
  light: 'bg-white/10 text-sun',
};

/**
 * Pill eyebrow + bold title. `highlight` is the word(s) in `title`
 * to underline with the yellow marker, e.g. title="Why choose us?" highlight="us".
 */
export default function SectionTitle({ eyebrow, title, highlight, intro, align = 'left', id, light = false, eyebrowColor = 'royal', className = '' }) {
  const centered = align === 'center';
  const lines = Array.isArray(title) ? title : [title];

  const renderLine = (line) => {
    if (!highlight || !line.includes(highlight)) return line;
    const [before, after] = line.split(highlight);
    return (
      <>
        {before}
        <span className="highlight">{highlight}</span>
        {after}
      </>
    );
  };

  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <Reveal
          as="p"
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase ${
            eyebrowColors[light ? 'light' : eyebrowColor]
          }`}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
          {eyebrow}
        </Reveal>
      )}
      <Reveal
        as="h2"
        id={id}
        delay={80}
        className={`mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08] font-extrabold tracking-tight ${
          light ? 'text-white [&_.highlight]:text-navy' : 'text-navy'
        }`}
      >
        {lines.map((l, i) => (
          <span key={i} className="block">
            {renderLine(l)}
          </span>
        ))}
      </Reveal>
      {intro && (
        <Reveal as="p" delay={160} className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/75' : 'text-muted'}`}>
          {intro}
        </Reveal>
      )}
    </div>
  );
}
