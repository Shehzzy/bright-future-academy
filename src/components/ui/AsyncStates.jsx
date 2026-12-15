import { RefreshCw, CloudOff } from 'lucide-react';
import Button from './Button';

export function CardSkeleton({ count = 3 }) {
  return (
    <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="overflow-hidden rounded-3xl border border-slate-100 bg-white">
          <div className="skeleton aspect-[16/10]" />
          <div className="space-y-3 p-6">
            <div className="skeleton h-4 w-1/3 rounded-full" />
            <div className="skeleton h-6 w-5/6 rounded-full" />
            <div className="skeleton h-4 w-full rounded-full" />
            <div className="skeleton h-4 w-2/3 rounded-full" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function LoadingStatus({ label = 'Loading…' }) {
  return (
    <p role="status" className="sr-only">
      {label}
    </p>
  );
}

export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center rounded-3xl bg-orange-soft/60 p-10 text-center">
      <span className="grid size-16 place-items-center rounded-2xl bg-white text-orange">
        <CloudOff className="size-8" aria-hidden="true" />
      </span>
      <p className="mt-5 font-display text-xl font-bold text-navy">{message}</p>
      <p className="mt-2 text-muted">Please check your connection and try again.</p>
      {onRetry && (
        <Button variant="orange" className="mt-6" onClick={onRetry}>
          <RefreshCw className="size-4" aria-hidden="true" />
          Try again
        </Button>
      )}
    </div>
  );
}
