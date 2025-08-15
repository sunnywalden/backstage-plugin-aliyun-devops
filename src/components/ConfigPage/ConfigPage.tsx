import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  Snackbar,
  Grid,
  Link,
  Divider,
} from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import {
  Save as SaveIcon,
  Delete as DeleteIcon,
  Help as HelpIcon,
} from '@material-ui/icons';
import { useApi } from '@backstage/core-plugin-api';
import { InfoCard, Progress } from '@backstage/core-components';
import { configApiRef, AliyunDevopsConfig } from '../../api/ConfigApi';

export const ConfigPage = () => {
  const configApi = useApi(configApiRef);
  const [config, setConfig] = useState<AliyunDevopsConfig>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');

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

  const handleSave = async () => {
    try {
      setSaving(true);
      await configApi.saveConfig(config);
      setSnackbarMessage('配置保存成功');
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
    } catch (error) {
      setSnackbarMessage('配置保存失败');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setSaving(false);
    }
  };

  const handleClear = async () => {
    try {
      setSaving(true);
      await configApi.clearConfig();
      setConfig({});
      setSnackbarMessage('配置已清除');
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
    } catch (error) {
      setSnackbarMessage('清除配置失败');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field: keyof AliyunDevopsConfig, value: string) => {
    setConfig(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  if (loading) {
    return <Progress />;
  }

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        阿里云 DevOps 配置
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <InfoCard title="API 配置">
            <Box display="flex" flexDirection="column" style={{ gap: '24px' }}>
              <TextField
                label="个人访问令牌"
                type="password"
                value={config.accessToken || ''}
                onChange={(e) => handleInputChange('accessToken', e.target.value)}
                fullWidth
                required
                helperText="在云效控制台生成的个人访问令牌"
              />
              
              <TextField
                label="组织 ID"
                value={config.organizationId || ''}
                onChange={(e) => handleInputChange('organizationId', e.target.value)}
                fullWidth
                helperText="云效组织的唯一标识符"
              />
              
              <TextField
                label="项目 ID"
                value={config.projectId || ''}
                onChange={(e) => handleInputChange('projectId', e.target.value)}
                fullWidth
                helperText="默认项目的唯一标识符"
              />
              
              <TextField
                label="API 端点"
                value={config.endpoint || ''}
                onChange={(e) => handleInputChange('endpoint', e.target.value)}
                fullWidth
                placeholder="https://devops.cn-hangzhou.aliyuncs.com"
                helperText="云效 API 服务端点，留空使用默认值"
              />

              <Box display="flex" style={{ gap: '16px', marginTop: '16px' }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSave}
                  disabled={saving || !config.accessToken}
                  startIcon={<SaveIcon />}
                >
                  {saving ? '保存中...' : '保存配置'}
                </Button>
                
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleClear}
                  disabled={saving}
                  startIcon={<DeleteIcon />}
                >
                  清除配置
                </Button>
              </Box>
            </Box>
          </InfoCard>
        </Grid>

        <Grid item xs={12} md={4}>
          <InfoCard title="配置帮助" icon={<HelpIcon />}>
            <Box display="flex" flexDirection="column" style={{ gap: '16px' }}>
              <Typography variant="body2">
                <strong>个人访问令牌</strong>
              </Typography>
              <Typography variant="body2" color="textSecondary">
                1. 登录云效控制台
                <br />
                2. 进入个人设置 → 个人访问令牌
                <br />
                3. 创建新令牌并复制到此处
              </Typography>
              
              <Divider />
              
              <Typography variant="body2">
                <strong>获取组织和项目 ID</strong>
              </Typography>
              <Typography variant="body2" color="textSecondary">
                在云效项目页面的 URL 中可以找到：
                <br />
                /organizations/[组织ID]/projects/[项目ID]
              </Typography>
              
              <Divider />
              
              <Typography variant="body2">
                <Link
                  href="https://help.aliyun.com/zh/yunxiao/developer-reference/api-reference-standard-proprietary/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  查看 API 文档
                </Link>
              </Typography>
            </Box>
          </InfoCard>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          variant="filled"
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};