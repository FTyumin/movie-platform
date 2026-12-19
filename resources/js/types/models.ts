// Shapes of the Eloquent models as controllers send them to pages.
// Relations and appended attributes are optional: each controller decides
// what to load, so pages must only rely on what their own props declare.

export interface User {
    id: number;
    name: string;
    email?: string;
    image: string | null;
    avatar_url?: string;
    is_admin?: boolean;
    created_at?: string;
}

export interface Genre {
    id: number;
    name: string;
}

export interface Person {
    id: number;
    first_name: string;
    last_name: string | null;
    slug: string;
    profile_path: string | null;
    biography?: string | null;
    pivot?: { role: 'actor' | 'director' };
}

export interface Movie {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    year?: number | null;
    language?: string | null;
    /** Minutes. */
    duration?: number | null;
    /** Cast to decimal:1 on the model, so it arrives as a string. */
    rating?: string | null;
    tmdb_rating?: string | null;
    trailer_url?: string | null;
    /** Raw TMDB path; build the URL with tmdbImage(). */
    poster_url?: string | null;
    genres?: Genre[];
    people?: Person[];
}

export interface Comment {
    id: number;
    description: string;
    user_id: number;
    review_id: number;
    created_at: string;
    user?: User;
}

export interface Review {
    id: number;
    title: string;
    description: string;
    rating: number;
    spoilers: boolean;
    user_id: number;
    movie_id: number;
    created_at: string;
    user?: User;
    movie?: Movie;
    comments?: Comment[];
    likes_count?: number;
}

export interface MovieList {
    id: number;
    name: string;
    description?: string | null;
    is_private?: boolean;
    user_id: number;
    user?: User;
    movies?: Movie[];
    movies_count?: number;
}

export interface Activity {
    id: number;
    user_id: number;
    activityable_type: string;
    activityable_id: number;
    created_at: string;
    user?: User;
}

/** Laravel's LengthAwarePaginator serialized to JSON. */
export interface Paginated<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    first_page_url: string;
    last_page_url: string;
    next_page_url: string | null;
    prev_page_url: string | null;
    path: string;
    links: { url: string | null; label: string; active: boolean }[];
}
