import React from 'react';
import { createDevApp } from '@backstage/dev-utils';
import { aliyunDevopsPlugin, AliyunDevopsPage, AliyunDevopsConfigPage } from '../src/plugin';

createDevApp()
  .registerPlugin(aliyunDevopsPlugin)
  .addPage({
    element: <AliyunDevopsPage />,
    title: 'Aliyun DevOps',
    path: '/aliyun-devops',
  })
  .addPage({
    element: <AliyunDevopsConfigPage />,
    title: 'DevOps Config',
    path: '/aliyun-devops/config',
  })
  .render();