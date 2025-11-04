{%- if cookiecutter.database != "none" %}
import { MicroframeworkLoader, MicroframeworkSettings } from 'microframework-w3tec';
import Container from 'typedi';

import { DEFAULT_CONNECTION } from '../../../constants';
import { createDatabaseConnection } from '../../database';

export const typeormLoader: MicroframeworkLoader = async (settings: MicroframeworkSettings | undefined) => {
    await createDatabaseConnection().then((connection) => {
        Container.set(DEFAULT_CONNECTION, connection);
        if (settings) {
            settings.setData(DEFAULT_CONNECTION, connection);
            settings.onShutdown(() => connection.destroy());
        }

    });
};
{%- endif %}
