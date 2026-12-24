// Only return to a known, same-origin protected route. Never follow arbitrary URLs.
export function getNextPath(search) {
  const next = new URLSearchParams(search).get('next');
  if (!next || /[\\\u0000-\u001f\u007f]/.test(next) || !next.startsWith('/') || next.startsWith('//')) {
    return '/dashboard';
  }
  try {
    const url = new URL(next, 'https://local.invalid');
    if (url.origin !== 'https://local.invalid' ||
        !(/^\/dashboard\/?$/.test(url.pathname) || /^\/lists\/[^/]+(?:\/items)?\/?$/.test(url.pathname))) {
      return '/dashboard';
    }
    return url.pathname + url.search + url.hash;
  } catch {
    return '/dashboard';
  }
}
