import { tracer } from 'dd-trace';

import { env } from '../env';

tracer.init({
  env: env.metrics.datadog.env,
  hostname: env.metrics.datadog.agentHost,
  port: env.metrics.datadog.traceAgentPort,
  logLevel: env.metrics.datadog.traceLogLevel as 'error' | 'debug',
  logInjection: env.metrics.datadog.logInjection,
  reportHostname: env.metrics.datadog.traceReportHostName,
  service: env.metrics.datadog.service,
});

tracer.use('http', {
  server: {
    blacklist: [/.*\/health$/],
    hooks: {
      request(span, request: any) {
        if (!(request.method || request.path || span)) {
          return;
        }
        const resourceName = `${request.method} ${request.path}`;
        span.setTag('resource.name', resourceName);
      },
    },
  },

  client: {
    blacklist: [/.*\/traces$/],
    // Only treat 5xx as errors on Datadog
    validateStatus: (code) => code < 500,
    hooks: {
      request(span, request: any) {
        if (!(request.method || request.path || span)) {
          return;
        }
        const resourceName = `${request.method} ${request.path}`;
        span.setTag('resource.name', resourceName);
      },
    },
  },
});

export function setDatadogTags(tags) {
  const currentSpan = tracer.scope().active();
  if (!currentSpan) return;

  // We are using a private API to get the root span here as the latest version of dd-tracer doesn't have a public api
  // exposed to return the root span (https://github.com/DataDog/dd-trace-js/issues/725#issuecomment-805277510)
  const rootSpan = (currentSpan.context() as any)._trace.started[0];
  Object.entries(tags).map(([tag, value]) => rootSpan.setTag(tag, value));
}

export function reportDatadogError(err) {
  setDatadogTags({ error: err });
}

export default tracer;