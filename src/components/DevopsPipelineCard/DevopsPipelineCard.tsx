import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Chip,
  Box,
  LinearProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@material-ui/core';
import {
  ExpandMore as ExpandMoreIcon,
  Refresh as RefreshIcon,
  Visibility as VisibilityIcon,
} from '@material-ui/icons';
import { useApi } from '@backstage/core-plugin-api';
import { InfoCard, Progress } from '@backstage/core-components';
import { aliyunDevopsApiRef, PipelineRun, PipelineJob } from '../../api';

interface DevopsPipelineCardProps {
  organizationId: string;
  projectId: string;
  pipelineId: string;
  title?: string;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'SUCCESS':
      return 'primary';
    case 'FAILED':
      return 'secondary';
    case 'RUNNING':
      return 'default';
    case 'CANCELED':
      return 'default';
    default:
      return 'default';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'SUCCESS':
      return '✅';
    case 'FAILED':
      return '❌';
    case 'RUNNING':
      return '🔄';
    case 'CANCELED':
      return '⏹️';
    default:
      return '⏸️';
  }
};

export const DevopsPipelineCard = ({
  organizationId,
  projectId,
  pipelineId,
  title = '流水线状态',
}: DevopsPipelineCardProps) => {
  const api = useApi(aliyunDevopsApiRef);
  const [pipelineRuns, setPipelineRuns] = useState<PipelineRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedLogs, setSelectedLogs] = useState<string>('');
  const [logsDialogOpen, setLogsDialogOpen] = useState(false);

  const fetchPipelineRuns = async () => {
    try {
      setLoading(true);
      setError(null);
      const runs = await api.getPipelineRuns(organizationId, projectId, pipelineId);
      setPipelineRuns(runs.slice(0, 5)); // 显示最近5次运行
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取流水线运行记录失败');
    } finally {
      setLoading(false);
    }
  };

  const handleViewLogs = async (runId: string, jobId: string) => {
    try {
      const logs = await api.getPipelineLogs(organizationId, projectId, pipelineId, runId, jobId);
      setSelectedLogs(logs);
      setLogsDialogOpen(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取日志失败');
    }
  };

  useEffect(() => {
    fetchPipelineRuns();
    
    // 自动刷新正在运行的流水线
    const interval = setInterval(() => {
      const hasRunning = pipelineRuns.some(run => run.status === 'RUNNING');
      if (hasRunning) {
        fetchPipelineRuns();
      }
    }, 10000); // 每10秒刷新一次

    return () => clearInterval(interval);
  }, [organizationId, projectId, pipelineId]);

  if (loading && pipelineRuns.length === 0) {
    return <Progress />;
  }

  if (error) {
    return (
      <InfoCard title={title}>
        <Typography color="error">{error}</Typography>
        <Button onClick={fetchPipelineRuns} startIcon={<RefreshIcon />}>
          重试
        </Button>
      </InfoCard>
    );
  }

  return (
    <>
      <InfoCard
        title={title}
        action={
          <IconButton onClick={fetchPipelineRuns} disabled={loading}>
            <RefreshIcon />
          </IconButton>
        }
      >
        {loading && <LinearProgress />}
        
        {pipelineRuns.length === 0 ? (
          <Typography>暂无流水线运行记录</Typography>
        ) : (
          <Box>
            {pipelineRuns.map((run, index) => (
              <Accordion key={run.pipelineRunId} defaultExpanded={index === 0}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Box display="flex" alignItems="center" width="100%">
                    <Typography variant="body1" style={{ marginRight: 8 }}>
                      {getStatusIcon(run.status)}
                    </Typography>
                    <Typography variant="body1" style={{ flexGrow: 1 }}>
                      运行 #{run.pipelineRunId.slice(-8)}
                    </Typography>
                    <Chip
                      label={run.status}
                      color={getStatusColor(run.status) as any}
                      size="small"
                      style={{ marginRight: 8 }}
                    />
                    <Typography variant="caption" color="textSecondary">
                      {new Date(run.startTime).toLocaleString()}
                    </Typography>
                  </Box>
                </AccordionSummary>
                
                <AccordionDetails>
                  <Box width="100%">
                    {run.duration && (
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        执行时长: {Math.round(run.duration / 1000)}秒
                      </Typography>
                    )}
                    
                    {run.stages.map(stage => (
                      <Box key={stage.stageId} mb={2}>
                        <Typography variant="subtitle2" gutterBottom>
                          阶段: {stage.name} {getStatusIcon(stage.status)}
                        </Typography>
                        
                        <List dense>
                          {stage.jobs.map(job => (
                            <ListItem key={job.jobId}>
                              <ListItemText
                                primary={`${job.name} ${getStatusIcon(job.status)}`}
                                secondary={job.startTime ? new Date(job.startTime).toLocaleString() : ''}
                              />
                              <IconButton
                                size="small"
                                onClick={() => handleViewLogs(run.pipelineRunId, job.jobId)}
                              >
                                <VisibilityIcon />
                              </IconButton>
                            </ListItem>
                          ))}
                        </List>
                      </Box>
                    ))}
                  </Box>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        )}
      </InfoCard>

      <Dialog
        open={logsDialogOpen}
        onClose={() => setLogsDialogOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>执行日志</DialogTitle>
        <DialogContent>
          <Box
            component="pre"
            style={{
              backgroundColor: '#f5f5f5',
              padding: '16px',
              borderRadius: '4px',
              overflow: 'auto',
              maxHeight: '400px',
              fontFamily: 'monospace',
              fontSize: '0.875rem',
            }}
          >
            {selectedLogs || '暂无日志'}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLogsDialogOpen(false)}>关闭</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};