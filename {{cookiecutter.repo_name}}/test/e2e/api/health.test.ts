import request from 'supertest';

import { bootstrapApp, BootstrapSettings } from '../../../src/utils/test/e2e/bootstrap';

describe('/', () => {

  // -------------------------------------------------------------------------
  // Setup up
  // -------------------------------------------------------------------------

  let settings: BootstrapSettings;
  beforeAll(async () => settings = await bootstrapApp());

  // -------------------------------------------------------------------------
  // Test cases
  // -------------------------------------------------------------------------

  test('POST: /health should return 200 if the health is ok', async () => {
    await request(settings.app)
      .get('/health')
      .expect('Content-Type', /json/)
      .expect(200);
  });

{%- if cookiecutter.database != "none" %}
  test('POST: /health should return 500 if the health is not ok', async () => {
    await settings.connection.destroy();
    await request(settings.app)
      .get('/health')
      .expect('Content-Type', /json/)
      .expect(500);
  });
{%- endif %}
});