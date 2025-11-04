import { MicroframeworkLoader } from 'microframework-w3tec';
import { useContainer as routingUseContainer } from 'routing-controllers';
import { Container } from 'typedi';
{%- if cookiecutter.database == "mysql" %}
import { useContainer as ormUseContainer } from 'typeorm';
{%- endif %}

export const iocLoader: MicroframeworkLoader = () => {

    /**
     * Setup routing-controllers to use typedi container.
     */
    routingUseContainer(Container);
{%- if cookiecutter.database == "mysql" %}
    /**
     * Setup typeorm to use typedi container.
     */
    ormUseContainer(Container);
{%- endif %}
};
