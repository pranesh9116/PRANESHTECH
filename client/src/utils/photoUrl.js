/**
 * Resolves a team member photo path to a full URL.
 *
 * - Uploaded photos from the server arrive as "/uploads/team/filename.jpg"
 *   → prefix with the API server origin so the browser can fetch them.
 * - External URLs (https://...) are returned unchanged.
 * - Empty / null → return empty string (caller shows initials fallback).
 *
 * The API server origin is read from VITE_API_URL env variable if set,
 * otherwise defaults to http://localhost:5000 for local dev.
 * In production behind Nginx (same origin proxy), '/uploads/...' works as-is.
 */
const API_ORIGIN =
    import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export function getPhotoUrl(image) {
    if (!image) return '';
    // Already a full URL (http / https / data: )
    if (/^https?:\/\/|^data:/.test(image)) return image;
    // Server-uploaded path like /uploads/team/team-xxx.jpg
    if (image.startsWith('/uploads/')) return `${API_ORIGIN}${image}`;
    return image;
}
