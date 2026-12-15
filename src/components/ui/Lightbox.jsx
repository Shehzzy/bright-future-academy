import { useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Modal from './Modal';
import Img from './Img';

/** Full-size image viewer with Prev/Next buttons and arrow-key navigation. */
export default function Lightbox({ items, index, onChange, onClose }) {
  const open = index !== null && index !== undefined;
  const current = open ? items[index] : null;
  const step = (dir) => onChange((index + dir + items.length) % items.length);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, index, items.length, onChange]);

  return (
    <Modal open={open} onClose={onClose} title={current?.label || current?.title} className="max-w-5xl">
      {current && (
        <figure>
          <Img src={current.image} alt={current.label || current.title} width={1600} className="max-h-[72vh] w-full object-cover" />
          <figcaption className="flex flex-wrap items-center justify-between gap-4 p-5">
            <span>
              <span className="block font-display text-xl font-bold text-navy">{current.label || current.title}</span>
              {current.text && <span className="block max-w-xl text-sm text-muted">{current.text}</span>}
            </span>
            <span className="flex items-center gap-2">
              <span className="mr-2 text-sm font-semibold text-muted" aria-live="polite">
                {index + 1} / {items.length}
              </span>
              {[
                { dir: -1, label: 'Previous photo', Icon: ChevronLeft },
                { dir: 1, label: 'Next photo', Icon: ChevronRight },
              ].map(({ dir, label, Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => step(dir)}
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-xl bg-sky text-royal transition hover:bg-royal hover:text-white focus-visible:outline-3 focus-visible:outline-sun"
                >
                  <Icon className="size-5" aria-hidden="true" />
                </button>
              ))}
            </span>
          </figcaption>
        </figure>
      )}
    </Modal>
  );
}
