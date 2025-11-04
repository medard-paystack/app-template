import * as http from 'http';

import { Application } from 'express';
import { bootstrapMicroframework } from 'microframework-w3tec';

{%- if cookiecutter.database != "none" %}
import { DataSource } from 'typeorm';
{%- endif %}

import { DEFAULT_CONNECTION } from '../../../constants';
import { catchAllLoader } from '../../../loaders/catchAllLoader';
import { eventDispatchLoader } from '../../../loaders/eventDispatchLoader';
import { expressLoader } from '../../../loaders/expressLoader';
import { iocLoader } from '../../../loaders/iocLoader';
import { metricsLoader } from '../../../loaders/metricsLoader';
import { winstonLoader } from '../../../loaders/winstonLoader';
{%- if cookiecutter.database != "none" %}

import { typeormLoader } from './typeormLoader';
{%- endif %}
{%- if cookiecutter.message_queue == "kafka" %}

import { kafkaLoader } from './kafkaLoader';
{%- endif %}

export interface BootstrapSettings {
    app: Application;
    server: http.Server;
    connection: DataSource;
}

export const bootstrapApp = async (): Promise<BootstrapSettings> => {
    return bootstrapMicroframework({
        loaders: [
            winstonLoader,
            iocLoader,
            eventDispatchLoader,
            {%- if cookiecutter.database != "none" %}
            typeormLoader,
            {%- endif %}
            {%- if cookiecutter.message_queue == "kafka" %}
            kafkaLoader,
            {%- endif %}
            metricsLoader,
            expressLoader,
            catchAllLoader,
        ],
    }).then((framework) => {
        return {
            app: framework.settings.getData('express_app') as Application,
            server: framework.settings.getData('express_server') as http.Server,
            {%- if cookiecutter.database != "none" %}
            connection: framework.settings.getData(DEFAULT_CONNECTION) as DataSource,
            {%- endif %}
        } as BootstrapSettings;

    });
};
