{%- if cookiecutter.database != "none" %}
import { MicroframeworkLoader, MicroframeworkSettings } from 'microframework-w3tec';
import Container from 'typedi';
import { DataSource } from 'typeorm';

import { DEFAULT_CONNECTION } from '../constants';
import { env } from '../env';

export const typeormLoader: MicroframeworkLoader = async (settings: MicroframeworkSettings | undefined) => {
 // register default connection.
  try {
  const dburl = `mongodb+srv://${env.db.username}:${env.db.password}@${env.db.host}/${env.db.database}?retryWrites=${env.db.retrywrites}`;

  const defaultConnection = new DataSource({
    type: env.db.type as any, // See createConnection options for valid types
    url: env.db.url || dburl,
    port: env.db.port,
    synchronize: env.db.synchronize,
    logging: env.db.logging,
    entities: env.app.dirs.entities,
    migrations: env.app.dirs.migrations,
    useUnifiedTopology: true,
    useNewUrlParser: true,
  });

  await defaultConnection.initialize();
  Container.set(DEFAULT_CONNECTION, defaultConnection);
  const migrations = await defaultConnection.runMigrations();

  migrations.forEach((e) => {
    console.log(`Migration completed: ${e.name}`);
  });

  if (settings) {
    settings.setData(DEFAULT_CONNECTION, defaultConnection);
    settings.onShutdown(() => defaultConnection.destroy());
  }
  
  } catch (err) {
  console.log(`Error connecting to default DB ${err}`);
  }
}
{%- endif %}
