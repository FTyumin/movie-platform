import '@inertiajs/core';

export * from './models';

/** Props HandleInertiaRequests::share() adds to every page. */
export interface SharedProps {
    name: string;
    auth: {
        user: {
            id: number;
            name: string;
            avatar_url: string;
            is_admin: boolean;
        } | null;
    };
    flash: {
        success: string | null;
        warning: string | null;
        error: string | null;
        message: string | null;
        status: string | null;
    };
    [key: string]: unknown;
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: SharedProps;
    }
}
