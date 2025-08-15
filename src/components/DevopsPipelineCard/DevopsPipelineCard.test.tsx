import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { TestApiProvider } from '@backstage/test-utils';
import { aliyunDevopsApiRef } from '../../api';
import { DevopsPipelineCard } from './DevopsPipelineCard';

const mockApi = {
  getPipelineRuns: jest.fn(),
  getPipelineLogs: jest.fn(),
};

describe('DevopsPipelineCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state initially', () => {
    mockApi.getPipelineRuns.mockReturnValue(new Promise(() => {}));
    
    render(
      <TestApiProvider apis={[[aliyunDevopsApiRef, mockApi]]}>
        <DevopsPipelineCard
          organizationId="org-1"
          projectId="project-1"
          pipelineId="pipeline-1"
        />
      </TestApiProvider>
    );

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('renders pipeline runs when loaded', async () => {
    const mockRuns = [
      {
        pipelineRunId: 'run-1',
        pipelineId: 'pipeline-1',
        status: 'SUCCESS',
        startTime: '2023-01-01T00:00:00Z',
        stages: [
          {
            stageId: 'stage-1',
            name: 'Build',
            status: 'SUCCESS',
            jobs: [
              {
                jobId: 'job-1',
                name: 'Compile',
                status: 'SUCCESS',
                startTime: '2023-01-01T00:00:00Z',
              },
            ],
          },
        ],
      },
    ];

    mockApi.getPipelineRuns.mockResolvedValue(mockRuns);

    render(
      <TestApiProvider apis={[[aliyunDevopsApiRef, mockApi]]}>
        <DevopsPipelineCard
          organizationId="org-1"
          projectId="project-1"
          pipelineId="pipeline-1"
        />
      </TestApiProvider>
    );

    await waitFor(() => {
      expect(screen.getByText(/运行 #run-1/)).toBeInTheDocument();
    });

    expect(screen.getByText('SUCCESS')).toBeInTheDocument();
    expect(screen.getByText('阶段: Build ✅')).toBeInTheDocument();
  });

  it('renders error state when API fails', async () => {
    mockApi.getPipelineRuns.mockRejectedValue(new Error('API Error'));

    render(
      <TestApiProvider apis={[[aliyunDevopsApiRef, mockApi]]}>
        <DevopsPipelineCard
          organizationId="org-1"
          projectId="project-1"
          pipelineId="pipeline-1"
        />
      </TestApiProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('API Error')).toBeInTheDocument();
    });
  });
});