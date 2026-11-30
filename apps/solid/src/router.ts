import { createRouter } from '@showcase/kit/router.ts';

import { parla } from './parla.jsx';
import { routes } from './routes.js';

export const router = createRouter(parla, routes);
