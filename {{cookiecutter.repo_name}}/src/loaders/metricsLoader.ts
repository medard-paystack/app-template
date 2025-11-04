import { StatsD } from 'hot-shots';
import { MicroframeworkLoader, MicroframeworkSettings } from 'microframework-w3tec';
import * as prom from 'prom-client';
import { Container } from 'typedi';

import { env } from '../env';

export const metricsLoader: MicroframeworkLoader = (settings: MicroframeworkSettings) => {
  console.log('Initializing StatsD client...');
  const statsd = new StatsD({
    port: env.metrics.statsd.port,
    globalTags: { env: env.metrics.datadog.env },
    errorHandler: (error) => {
      console.log(`StatsD client error: ${error}`);
    },
  });
  Container.set('datadog.statsd', statsd);

  console.log('Initializing Prometheus client...');
  const promRegistry = new prom.Registry();
  promRegistry.setDefaultLabels({
    app: {{cookiecutter.project_name}}
  });
  prom.collectDefaultMetrics({ register: promRegistry });

  Container.set('prom-client', prom);
  Container.set('prom-registry', promRegistry);

  settings.onShutdown (() => {
    console.log('Closing StatsD client...');
    statsd.close();
    console.log('StatsD client closed.');
  });
};
