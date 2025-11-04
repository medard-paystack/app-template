import {
  Get,
{%- if cookiecutter.database != "none" %}
  InternalServerError,
{%- endif %}
  JsonController
} from 'routing-controllers';
{%- if cookiecutter.database != "none" %}
import { Container } from 'typedi';
import { DataSource } from 'typeorm';
{%- endif %}

import { DEFAULT_CONNECTION } from '../../constants';
import { env } from '../../env';

@JsonController('/health')
export class HealthController {

  @Get()
  public getHealth(): Promise<any> {
{%- if cookiecutter.database != "none" %}
    const connected: DataSource = Container.get(DEFAULT_CONNECTION);
    if (connected.isInitialized) {
      return Promise.resolve({
        name: env.app.name,
        version: env.app.version,
        description: env.app.description,
      });
    }
    return Promise.reject(new InternalServerError('cannot connect to database'));
{%- else %}
    return Promise.resolve({
      name: env.app.name,
      version: env.app.version,
      description: env.app.description,
    });
{%- endif %}
  }
}
