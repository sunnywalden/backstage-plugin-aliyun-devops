import {
  DiscoveryApi,
  FetchApi,
} from '@backstage/core-plugin-api';
import {
  AliyunDevopsApi,
  Pipeline,
  PipelineRun,
  TriggerPipelineRequest,
} from './AliyunDevopsApi';
import { ConfigApi } from './ConfigApi';

export class AliyunDevopsClient implements AliyunDevopsApi {
  private readonly discoveryApi: DiscoveryApi;
  private readonly fetchApi: FetchApi;
  private readonly configApi: ConfigApi;

  constructor(options: {
    discoveryApi: DiscoveryApi;
    fetchApi: FetchApi;
    configApi: ConfigApi;
  }) {
    this.discoveryApi = options.discoveryApi;
    this.fetchApi = options.fetchApi;
    this.configApi = options.configApi;
  }

  private async getBaseUrl(): Promise<string> {
    const config = await this.configApi.getConfig();
    return config.endpoint || 'https://devops.cn-hangzhou.aliyuncs.com';
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const config = await this.configApi.getConfig();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    if (config.accessToken) {
      headers.Authorization = `Bearer ${config.accessToken}`;
    }
    
    return headers;
  }

  async getPipelines(organizationId: string, projectId: string): Promise<Pipeline[]> {
    const baseUrl = await this.getBaseUrl();
    const headers = await this.getHeaders();
    const response = await this.fetchApi.fetch(
      `${baseUrl}/organizations/${organizationId}/projects/${projectId}/pipelines`,
      { headers },
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch pipelines: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.pipelines || [];
  }

  async getPipelineRuns(
    organizationId: string,
    projectId: string,
    pipelineId: string,
  ): Promise<PipelineRun[]> {
    const baseUrl = await this.getBaseUrl();
    const headers = await this.getHeaders();
    const response = await this.fetchApi.fetch(
      `${baseUrl}/organizations/${organizationId}/projects/${projectId}/pipelines/${pipelineId}/runs`,
      { headers },
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch pipeline runs: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.runs || [];
  }

  async getPipelineRun(
    organizationId: string,
    projectId: string,
    pipelineId: string,
    runId: string,
  ): Promise<PipelineRun> {
    const baseUrl = await this.getBaseUrl();
    const headers = await this.getHeaders();
    const response = await this.fetchApi.fetch(
      `${baseUrl}/organizations/${organizationId}/projects/${projectId}/pipelines/${pipelineId}/runs/${runId}`,
      { headers },
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch pipeline run: ${response.statusText}`);
    }
    
    return await response.json();
  }

  async triggerPipeline(request: TriggerPipelineRequest): Promise<{ pipelineRunId: string }> {
    const baseUrl = await this.getBaseUrl();
    const headers = await this.getHeaders();
    const response = await this.fetchApi.fetch(
      `${baseUrl}/organizations/${request.organizationId}/projects/${request.projectId}/pipelines/${request.pipelineId}/trigger`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          ref: request.ref,
          variables: request.variables,
        }),
      },
    );
    
    if (!response.ok) {
      throw new Error(`Failed to trigger pipeline: ${response.statusText}`);
    }
    
    return await response.json();
  }

  async getPipelineLogs(
    organizationId: string,
    projectId: string,
    pipelineId: string,
    runId: string,
    jobId: string,
  ): Promise<string> {
    const baseUrl = await this.getBaseUrl();
    const headers = await this.getHeaders();
    const response = await this.fetchApi.fetch(
      `${baseUrl}/organizations/${organizationId}/projects/${projectId}/pipelines/${pipelineId}/runs/${runId}/jobs/${jobId}/logs`,
      { headers },
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch pipeline logs: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.logs || '';
  }
}