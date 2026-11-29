import { createRouter } from '@playground/kit/router.ts';

import { parla } from './parla.js';
import { routes } from './routes.js';

export const router = createRouter(parla, routes);
