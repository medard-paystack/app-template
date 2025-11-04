import 'reflect-metadata';
import { bootstrapMicroframework } from 'microframework-w3tec';

import { env } from './env';
import { banner } from './lib/banner';
import { logger } from './lib/logger';
import { catchAllLoader } from './loaders/catchAllLoader';
import { datadogLoader } from './loaders/datadogLoader';
import { eventDispatchLoader } from './loaders/eventDispatchLoader';
import { expressLoader } from './loaders/expressLoader';
import { iocLoader } from './loaders/iocLoader';
{%- if cookiecutter.message_queue == "kafka" %}
import { kafkaLoader } from './loaders/kafkaLoader';
{%- endif %}
import { metricsLoader } from './loaders/metricsLoader';
import { swaggerLoader } from './loaders/swaggerLoader';
{%- if cookiecutter.database != "none" %}
import { typeormLoader } from './loaders/typeormLoader';
{%- endif %}
import { winstonLoader } from './loaders/winstonLoader';
import { buildSwagger } from './utils/swaggerBuilder';


if (env.isDevelopment) {
  buildSwagger();
}

const loadersArr = [
  datadogLoader,
  winstonLoader,
  iocLoader,
  eventDispatchLoader,
  expressLoader,
  metricsLoader,
  swaggerLoader,
  catchAllLoader,
];

{%- if cookiecutter.message_queue == "kafka" %}
loadersArr.push(kafkaLoader);
{%- endif %}

{%- if cookiecutter.database != "none" %}
if (!env.db.disabled) {
  loadersArr.unshift(typeormLoader);
}
{%- endif %}

bootstrapMicroframework({
  /**
   * Loader is a place where you can configure all your modules during microframework
   * bootstrap process. All loaders are executed one by one in a sequential order.
   */
  loaders: loadersArr,
})
  .then((framework) => {
    const signalTraps: NodeJS.Signals[] = ['SIGTERM', 'SIGINT', 'SIGUSR2'];
    signalTraps.map((signalType) => {
      process.once(signalType, () => framework.shutdown());
    });
    banner(logger);
  })
  .catch(error => logger.error('Application has crashed: ' + error));
