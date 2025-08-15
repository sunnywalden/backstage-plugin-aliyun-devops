import { createRouteRef, createSubRouteRef } from '@backstage/core-plugin-api';

export const rootRouteRef = createRouteRef({
  id: 'aliyun-devops',
});

export const configRouteRef = createSubRouteRef({
  id: 'aliyun-devops/config',
  parent: rootRouteRef,
  path: '/config',
});