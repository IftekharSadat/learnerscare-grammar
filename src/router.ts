import { useEffect, useState } from 'react';

export interface Route {
  name: 'landing' | 'dashboard' | 'home' | 'unit' | 'node' | 'profile' | 'fixit' | 'lab';
  unitId?: string;
  nodeId?: string;
  query: URLSearchParams;
}

const ENTERED_KEY = 'learnerscare:entered';

/** The public landing page is shown on the bare URL until the visitor has entered the app once. */
export function hasEntered(): boolean {
  try { return localStorage.getItem(ENTERED_KEY) === '1'; } catch { return false; }
}
export function markEntered() {
  try { localStorage.setItem(ENTERED_KEY, '1'); } catch { /* private mode: landing simply shows again */ }
}

export function parse(hash: string): Route {
  const [path, q = ''] = hash.replace(/^#\/?/, '').split('?');
  const parts = path.split('/').filter(Boolean);
  const query = new URLSearchParams(q);
  if (parts[0] === 'u' && parts[1] && parts[2] === 'n' && parts[3]) return { name: 'node', unitId: parts[1], nodeId: decodeURIComponent(parts[3]), query };
  if (parts[0] === 'u' && parts[1]) return { name: 'unit', unitId: parts[1], query };
  if (parts[0] === 'welcome') return { name: 'landing', query };
  if (parts[0] === 'dashboard') return { name: 'dashboard', query };
  if (parts[0] === 'app') return { name: 'home', query };
  if (parts[0] === 'profile') return { name: 'profile', query };
  if (parts[0] === 'lab') return { name: 'lab', query };
  if (parts[0] === 'fixit') return { name: 'fixit', unitId: parts[1], query };
  return { name: parts.length === 0 && !hasEntered() ? 'landing' : 'home', query };
}

export function navigate(to: string, replace = false) {
  if (to !== 'welcome') markEntered();
  const url = `#/${to.replace(/^#?\/?/, '')}`;
  if (replace) history.replaceState(null, '', url);
  else history.pushState(null, '', url);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(location.hash));
  useEffect(() => {
    const on = () => {
      setRoute(parse(location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    window.addEventListener('popstate', on);
    return () => {
      window.removeEventListener('hashchange', on);
      window.removeEventListener('popstate', on);
    };
  }, []);
  return route;
}
