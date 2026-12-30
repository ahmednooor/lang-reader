import { appConfig } from '@/config/app';

import { en } from './en';

const catalogs = { en } as const;

export const strings = catalogs[appConfig.locale];
