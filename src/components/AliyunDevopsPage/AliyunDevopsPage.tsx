import React, { useState, useEffect } from 'react';
import { Grid, Typography, Button, Box } from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { Settings as SettingsIcon } from '@material-ui/icons';
import {
  Page,
  Header,
  Content,
  ContentHeader,
  SupportButton,
  Progress,
} from '@backstage/core-components';
import { useApi, useRouteRef } from '@backstage/core-plugin-api';
import { DevopsPipelineCard } from '../DevopsPipelineCard';
import { DevopsTriggerButton } from '../DevopsTriggerButton';
import { configApiRef, AliyunDevopsConfig } from '../../api/ConfigApi';
import { configRouteRef } from '../../routes';

export const AliyunDevopsPage = () => {
  const configApi = useApi(configApiRef);
  const configPageRoute = useRouteRef(configRouteRef);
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

  const isConfigured = config.accessToken && config.organizationId && config.projectId;

  return (
    <Page themeId="tool">
      <Header title="阿里云 DevOps" subtitle="流水线管理和监控">
        <Button
          variant="outlined"
          startIcon={<SettingsIcon />}
          href={configPageRoute()}
        >
          配置
        </Button>
        <SupportButton>阿里云 DevOps 插件帮助您管理和监控流水线</SupportButton>
      </Header>
      <Content>
        {!isConfigured ? (
          <Box p={3}>
            <Alert severity="warning" action={
              <Button color="inherit" size="small" href={configPageRoute()}>
                立即配置
              </Button>
            }>
              请先配置阿里云 DevOps 访问令牌和项目信息才能使用插件功能
            </Alert>
          </Box>
        ) : (
          <>
            <ContentHeader title="流水线概览">
              <DevopsTriggerButton
                organizationId={config.organizationId!}
                projectId={config.projectId!}
                pipelineId="your-pipeline-id" // 这里可以从 URL 参数或其他地方获取
                onTriggerSuccess={(runId) => {
                  console.log('Pipeline triggered successfully:', runId);
                }}
              />
            </ContentHeader>
            
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <DevopsPipelineCard
                  organizationId={config.organizationId!}
                  projectId={config.projectId!}
                  pipelineId="your-pipeline-id" // 这里可以从 URL 参数或其他地方获取
                  title="最近的流水线运行"
                />
              </Grid>
            </Grid>
          </>
        )}
      </Content>
    </Page>
  );
};