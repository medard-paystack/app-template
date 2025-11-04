import * as express from 'express';
import morgan from 'morgan';
import { ExpressMiddlewareInterface, Middleware } from 'routing-controllers';
import { Service } from 'typedi';

import { Logger } from '../decorators/Logger';
import { env } from '../env';
import { LoggerInterface } from '../lib/logger';

@Service()
@Middleware({ type: 'before' })
export class LogMiddleware implements ExpressMiddlewareInterface {

    constructor(@Logger() private log: LoggerInterface) {}

    public use(req: express.Request, res: express.Response, next: express.NextFunction): any {
        return morgan(env.log.output, {
            stream: {
                write: this.log.info.bind(this.log),
            },
            
            // Skip healthcheck endpoint
            skip: (req) => env.node !== 'development' && req.url.startsWith('/health'),
        })(req, res, next);
    }
}
