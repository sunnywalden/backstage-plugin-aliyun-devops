import {
  createPlugin,
  createRoutableExtension,
  createApiFactory,
  discoveryApiRef,
  fetchApiRef,
  storageApiRef,
} from '@backstage/core-plugin-api';

import { rootRouteRef, configRouteRef } from './routes';
import { aliyunDevopsApiRef, AliyunDevopsClient, configApiRef, ConfigClient } from './api';

export const aliyunDevopsPlugin = createPlugin({
  id: 'aliyun-devops',
  routes: {
    root: rootRouteRef,
    config: configRouteRef,
  },
  apis: [
    createApiFactory({
      api: configApiRef,
      deps: {
        storageApi: storageApiRef,
      },
      factory: ({ storageApi }) => new ConfigClient(storageApi),
    }),
    createApiFactory({
      api: aliyunDevopsApiRef,
      deps: {
        discoveryApi: discoveryApiRef,
        fetchApi: fetchApiRef,
        configApi: configApiRef,
      },
      factory: ({ discoveryApi, fetchApi, configApi }) =>
        new AliyunDevopsClient({ discoveryApi, fetchApi, configApi }),
    }),
  ],
});

export const AliyunDevopsPage = aliyunDevopsPlugin.provide(
  createRoutableExtension({
    name: 'AliyunDevopsPage',
    component: () =>
      import('./components/AliyunDevopsPage').then(m => m.AliyunDevopsPage),
    mountPoint: rootRouteRef,
  }),
);

export const AliyunDevopsConfigPage = aliyunDevopsPlugin.provide(
  createRoutableExtension({
    name: 'AliyunDevopsConfigPage',
    component: () =>
      import('./components/ConfigPage').then(m => m.ConfigPage),
    mountPoint: rootRouteRef,
  }),
);