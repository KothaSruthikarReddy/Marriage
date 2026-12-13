/**
 * Resolves a path inside `public/` against Vite's configured `base` URL so
 * static assets load correctly in both root dev servers and subpath hosts
 * such as GitHub Pages (`/Marriage/`).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}
