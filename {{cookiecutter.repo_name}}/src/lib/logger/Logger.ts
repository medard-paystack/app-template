import pino from 'pino';

import { env } from '../../env';

export const logger = pino({
    level: env.log.level || 'info',
    formatters: {
      level: (label) => {
        return { level: label };
      },
    },
  });
