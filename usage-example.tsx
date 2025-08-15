import React from 'react';
import { Grid } from '@material-ui/core';
import { DevopsPipelineCard, DevopsTriggerButton } from '@internal/backstage-plugin-aliyun-devops';

// 在实体页面中使用示例
export const EntityDevOpsContent = () => {
  // 从实体注解中获取配置
  const organizationId = 'your-org-id';
  const projectId = 'your-project-id';
  const pipelineId = 'your-pipeline-id';

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={8}>
        <DevopsPipelineCard
          organizationId={organizationId}
          projectId={projectId}
          pipelineId={pipelineId}
          title="构建状态"
        />
      </Grid>
      
      <Grid item xs={12} md={4}>
        <DevopsTriggerButton
          organizationId={organizationId}
          projectId={projectId}
          pipelineId={pipelineId}
          buttonText="部署到生产环境"
          onTriggerSuccess={(runId) => {
            // 触发成功后的回调
            console.log('Deployment triggered:', runId);
          }}
          onTriggerError={(error) => {
            // 触发失败后的回调
            console.error('Deployment failed:', error);
          }}
        />
      </Grid>
    </Grid>
  );
};

// 在 catalog-info.yaml 中添加注解
/*
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: my-service
  annotations:
    aliyun.com/devops-organization-id: "your-organization-id"
    aliyun.com/devops-project-id: "your-project-id"  
    aliyun.com/devops-pipeline-id: "your-pipeline-id"
spec:
  type: service
  lifecycle: production
  owner: team-a
*/