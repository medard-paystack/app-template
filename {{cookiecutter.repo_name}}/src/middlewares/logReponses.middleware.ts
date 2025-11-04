import * as mung from 'express-mung';
import { ExpressMiddlewareInterface, Middleware } from 'routing-controllers';
import { Service } from 'typedi';

import { setDatadogTags } from '../lib/ddtracer';

@Middleware({ type: 'before' })
@Service()
export class LogResponseMiddleware implements ExpressMiddlewareInterface {
  public logResponse(body, req, res) {
    // Log error details in DataDog
    const { error = {} } = body;
    setDatadogTags({
      error_type: error.type,
      error_code: error.code,
      error_param: error.param,
    });
  }
  use = mung.json(this.logResponse, { mungError: true });
}