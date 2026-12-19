import '../css/app.css';

import { createInertiaApp, type ResolvedComponent } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

const pages = import.meta.glob<{ default: ResolvedComponent }>('./pages/**/*.tsx');

createInertiaApp({
    title: (title) => (title ? `${title} · Filmstack` : 'Filmstack'),
    resolve: async (name) => {
        const importPage = pages[`./pages/${name}.tsx`];
        if (!importPage) {
            throw new Error(`Inertia page not found: ${name}`);
        }
        const page = (await importPage()).default;
        // Phase 1 sets the default layout here: AppLayout for everything
        // except auth/* and HomeGuest, unless the page declares its own.
        return page;
    },
    setup({ el, App, props }) {
        if (el) createRoot(el).render(<App {...props} />);
    },
    progress: {
        color: '#ffc91c',
    },
});
