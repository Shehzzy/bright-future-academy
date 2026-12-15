import { useEffect } from 'react';
import { school } from '../data/site';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${school.name}` : `${school.name} | Where Young Minds Grow`;
  }, [title]);
}
