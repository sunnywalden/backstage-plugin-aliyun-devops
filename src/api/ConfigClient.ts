import { StorageApi } from '@backstage/core-plugin-api';
import { ConfigApi, AliyunDevopsConfig } from './ConfigApi';

const CONFIG_KEY = 'aliyun-devops-config';

export class ConfigClient implements ConfigApi {
  private readonly storageApi: StorageApi;

  constructor(storageApi: StorageApi) {
    this.storageApi = storageApi;
  }

  async getConfig(): Promise<AliyunDevopsConfig> {
    try {
      // 使用 localStorage 作为简单的存储方案
      const stored = localStorage.getItem(CONFIG_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
      return {};
    } catch (error) {
      console.warn('Failed to load config from storage:', error);
      return {};
    }
  }

  async saveConfig(config: AliyunDevopsConfig): Promise<void> {
    try {
      // 使用 localStorage 保存配置
      localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
    } catch (error) {
      console.error('Failed to save config to storage:', error);
      throw error;
    }
  }

  async clearConfig(): Promise<void> {
    try {
      localStorage.removeItem(CONFIG_KEY);
    } catch (error) {
      console.error('Failed to clear config from storage:', error);
      throw error;
    }
  }
}