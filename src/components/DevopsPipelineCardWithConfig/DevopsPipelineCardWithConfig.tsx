import React, { useState, useEffect } from 'react';
import { useApi } from '@backstage/core-plugin-api';
import { Progress } from '@backstage/core-components';
import { DevopsPipelineCard } from '../DevopsPipelineCard';
import { configApiRef, AliyunDevopsConfig } from '../../api/ConfigApi';

interface DevopsPipelineCardWithConfigProps {
  pipelineId: string;
  title?: string;
  organizationId?: string;
  projectId?: string;
}

export const DevopsPipelineCardWithConfig = ({
  pipelineId,
  title,
  organizationId: propOrganizationId,
  projectId: propProjectId,
}: DevopsPipelineCardWithConfigProps) => {
  const configApi = useApi(configApiRef);
  const [config, setConfig] = useState<AliyunDevopsConfig>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      setLoading(true);
      const savedConfig = await configApi.getConfig();
      setConfig(savedConfig);
    } catch (error) {
      console.error('Failed to load config:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Progress />;
  }

  const organizationId = propOrganizationId || config.organizationId;
  const projectId = propProjectId || config.projectId;

  if (!organizationId || !projectId) {
    return (
      <div>
        请先配置阿里云 DevOps 组织 ID 和项目 ID
      </div>
    );
  }

  return (
    <DevopsPipelineCard
      organizationId={organizationId}
      projectId={projectId}
      pipelineId={pipelineId}
      title={title}
    />
  );
};