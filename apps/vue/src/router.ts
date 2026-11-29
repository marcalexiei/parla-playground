import { createRouter } from '@playground/kit/router.ts';

import { parla } from './parla.ts';
import { routes } from './routes.ts';

export const router = createRouter(parla, routes);
