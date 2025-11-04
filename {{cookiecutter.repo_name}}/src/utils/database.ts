{%- if cookiecutter.database == "mongodb" %}
import { MongoMemoryServer } from 'mongodb-memory-server';
{%- endif %}
import { DataSource } from 'typeorm';
import { disconnect, setConnection } from 'typeorm-factory-tools';

import { env } from '../env';

export const createDatabaseConnection = async (): Promise<DataSource> => {
    {%- if cookiecutter.database == "mongodb" %}

    const mongoServer = await MongoMemoryServer.create();

    {%- endif %}

    const dataSource = new DataSource({
        type: env.db.type as any, // See createConnection options for valid types
        {%- if cookiecutter.database == "mongodb" %}
        url: mongoServer.getUri(),
        {%- elif cookiecutter.database == "mysql" %}
        host: env.db.host,
        port: env.db.port,
        username: env.db.username,
        password: env.db.password,
        {%- endif %}
        logging: true,
        entities: env.app.dirs.entities,
        migrations: env.app.dirs.migrations,
        useUnifiedTopology: true,
    });

    await dataSource.initialize();
    setConnection(dataSource);
    return dataSource;
};

export const dropDatabaseConnection = async (dataSource: DataSource) => {
    await dataSource.dropDatabase();
    await disconnect();
};

export const migrateDatabase = (conn: DataSource) => {
    return conn.runMigrations();
};

export const closeDatabase = (conn: DataSource) => {
    return conn.destroy();
};
