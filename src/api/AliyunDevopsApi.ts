import { createApiRef } from '@backstage/core-plugin-api';

export interface Pipeline {
  pipelineId: string;
  name: string;
  status: 'RUNNING' | 'SUCCESS' | 'FAILED' | 'CANCELED' | 'PENDING';
  createTime: string;
  updateTime: string;
  organizationId: string;
  projectId: string;
}

export interface PipelineRun {
  pipelineRunId: string;
  pipelineId: string;
  status: 'RUNNING' | 'SUCCESS' | 'FAILED' | 'CANCELED' | 'PENDING';
  startTime: string;
  endTime?: string;
  duration?: number;
  stages: PipelineStage[];
}

export interface PipelineStage {
  stageId: string;
  name: string;
  status: 'RUNNING' | 'SUCCESS' | 'FAILED' | 'CANCELED' | 'PENDING';
  startTime?: string;
  endTime?: string;
  jobs: PipelineJob[];
}

export interface PipelineJob {
  jobId: string;
  name: string;
  status: 'RUNNING' | 'SUCCESS' | 'FAILED' | 'CANCELED' | 'PENDING';
  startTime?: string;
  endTime?: string;
  logs?: string;
}

export interface TriggerPipelineRequest {
  pipelineId: string;
  organizationId: string;
  projectId: string;
  ref?: string;
  variables?: Record<string, string>;
}

export interface AliyunDevopsApi {
  getPipelines(organizationId: string, projectId: string): Promise<Pipeline[]>;
  getPipelineRuns(organizationId: string, projectId: string, pipelineId: string): Promise<PipelineRun[]>;
  getPipelineRun(organizationId: string, projectId: string, pipelineId: string, runId: string): Promise<PipelineRun>;
  triggerPipeline(request: TriggerPipelineRequest): Promise<{ pipelineRunId: string }>;
  getPipelineLogs(organizationId: string, projectId: string, pipelineId: string, runId: string, jobId: string): Promise<string>;
}

export const aliyunDevopsApiRef = createApiRef<AliyunDevopsApi>({
  id: 'plugin.aliyun-devops.service',
});