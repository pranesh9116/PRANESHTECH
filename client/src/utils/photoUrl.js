/**
 * Resolves a team member photo path to a full URL.
 *
 * - Uploaded photos from the server arrive as "/uploads/team/filename.jpg"
 *   In development: Vite proxies /uploads → http://localhost:5000, so we use
 *   the path as-is (relative) — no hardcoded origin needed.
 *   In production (behind Nginx same-origin proxy): also works as-is.
 *   If VITE_API_URL is explicitly set (e.g. a remote server), we strip /api
 *   and prepend the origin.
 *
 * - External URLs (https://...) are returned unchanged.
 * - Empty / null → return empty string (caller shows initials fallback).
 */
const EXPLICIT_ORIGIN = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace('/api', '').replace(/\/$/, '')
    : null;

export function getPhotoUrl(image) {
    if (!image) return '';
    // Already a full URL (http / https / data:)
    if (/^https?:\/\/|^data:/.test(image)) return image;
    // Server-uploaded path like /uploads/team/team-xxx.jpg
    if (image.startsWith('/uploads/')) {
        // If an explicit remote API URL is configured, prefix with its origin
        // Otherwise rely on the Vite dev proxy (or Nginx in production) — use relative path
        return EXPLICIT_ORIGIN ? `${EXPLICIT_ORIGIN}${image}` : image;
    }
    return image;
}
