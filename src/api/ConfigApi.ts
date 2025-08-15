import { createApiRef } from '@backstage/core-plugin-api';

export interface AliyunDevopsConfig {
  accessToken?: string;
  organizationId?: string;
  projectId?: string;
  endpoint?: string;
  [key: string]: string | undefined;
}

export interface ConfigApi {
  getConfig(): Promise<AliyunDevopsConfig>;
  saveConfig(config: AliyunDevopsConfig): Promise<void>;
  clearConfig(): Promise<void>;
}

export const configApiRef = createApiRef<ConfigApi>({
  id: 'plugin.aliyun-devops.config',
});