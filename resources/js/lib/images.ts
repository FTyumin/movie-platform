export type TmdbSize = 'w185' | 'w200' | 'w300' | 'w342' | 'w500' | 'w780' | 'w1280' | 'original';

/**
 * Full TMDB image URL for a stored poster/profile path, or null when the
 * record has none so callers can render their own fallback.
 */
export function tmdbImage(path: string | null | undefined, size: TmdbSize = 'w500'): string | null {
    if (!path) return null;
    return `https://image.tmdb.org/t/p/${size}/${path.replace(/^\/+/, '')}`;
}

export const PERSON_PLACEHOLDER = '/images/person-placeholder.png';
