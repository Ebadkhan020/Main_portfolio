import { useEffect, useState, useSyncExternalStore } from 'react';

export async function api(url, options = {}) {
  const isForm = options.body instanceof FormData;
  const res = await fetch('/api' + url, {
    ...options,
    headers: options.body && !isForm ? { 'Content-Type': 'application/json' } : undefined,
    body: options.body && !isForm ? JSON.stringify(options.body) : options.body
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Unable to reach the server.'), { status: res.status });
  return data;
}

export function useApi(url) {
  const [state, setState] = useState({ data: null, error: '', loading: true });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let alive = true;
    api(url)
      .then((data) => alive && setState({ data, error: '', loading: false }))
      .catch((e) => alive && setState({ data: null, error: e.message, loading: false }));
    return () => { alive = false; };
  }, [url, tick]);
  return { ...state, reload: () => setTick((t) => t + 1) };
}

// Chota sa router
const subscribe = (cb) => {
  window.addEventListener('popstate', cb);
  return () => window.removeEventListener('popstate', cb);
};
export const usePath = () => useSyncExternalStore(subscribe, () => window.location.pathname);
export function go(to) {
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

export function track(path, projectId) {
  let visitorId = '';
  try {
    visitorId = localStorage.getItem('vid') || Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('vid', visitorId);
  } catch { /* private mode */ }
  api('/track', { method: 'POST', body: { path, projectId, visitorId, referrer: document.referrer } }).catch(() => {});
}
