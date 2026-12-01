import { useCallback, useEffect, useState } from 'react';

export const PAGES = ['home', 'projects', 'services', 'credentials', 'craft', 'contact'];

const read = () => {
  const h = window.location.hash.replace(/^#\/?/, '');
  return PAGES.includes(h) ? h : 'home';
};

/* Hash routing:  /#projects  /#contact …  → back button, refresh, share link সব কাজ করে */
export default function useHashPage() {
  const [page, setPage] = useState(read);

  useEffect(() => {
    const sync = () => setPage(read());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const navigate = useCallback((id) => {
    if (!PAGES.includes(id)) return;
    const url = id === 'home' ? window.location.pathname + window.location.search : `#${id}`;
    if (read() !== id) window.history.pushState(null, '', url);
    setPage(id);
  }, []);

  return [page, navigate];
}
