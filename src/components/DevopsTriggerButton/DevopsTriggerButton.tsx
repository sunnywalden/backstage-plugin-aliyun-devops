import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Typography,
  Chip,
  IconButton,
  Snackbar,

} from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import {
  PlayArrow as PlayArrowIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@material-ui/icons';
import { useApi } from '@backstage/core-plugin-api';
import { aliyunDevopsApiRef, TriggerPipelineRequest } from '../../api';

interface DevopsTriggerButtonProps {
  organizationId: string;
  projectId: string;
  pipelineId: string;
  buttonText?: string;
  variant?: 'text' | 'outlined' | 'contained';
  color?: 'default' | 'inherit' | 'primary' | 'secondary';
  disabled?: boolean;
  onTriggerSuccess?: (pipelineRunId: string) => void;
  onTriggerError?: (error: string) => void;
}

interface Variable {
  key: string;
  value: string;
}

export const DevopsTriggerButton = ({
  organizationId,
  projectId,
  pipelineId,
  buttonText = '触发构建',
  variant = 'contained',
  color = 'primary',
  disabled = false,
  onTriggerSuccess,
  onTriggerError,
}: DevopsTriggerButtonProps) => {
  const api = useApi(aliyunDevopsApiRef);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ref, setRef] = useState('main');
  const [variables, setVariables] = useState<Variable[]>([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');

  const handleAddVariable = () => {
    setVariables([...variables, { key: '', value: '' }]);
  };

  const handleRemoveVariable = (index: number) => {
    setVariables(variables.filter((_, i) => i !== index));
  };

  const handleVariableChange = (index: number, field: 'key' | 'value', value: string) => {
    const newVariables = [...variables];
    newVariables[index][field] = value;
    setVariables(newVariables);
  };

  const handleTrigger = async () => {
    try {
      setLoading(true);
      
      const variablesMap: Record<string, string> = {};
      variables.forEach(variable => {
        if (variable.key && variable.value) {
          variablesMap[variable.key] = variable.value;
        }
      });

      const request: TriggerPipelineRequest = {
        organizationId,
        projectId,
        pipelineId,
        ref: ref || undefined,
        variables: Object.keys(variablesMap).length > 0 ? variablesMap : undefined,
      };

      const result = await api.triggerPipeline(request);
      
      setSnackbarMessage(`流水线触发成功！运行ID: ${result.pipelineRunId}`);
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
      setDialogOpen(false);
      
      if (onTriggerSuccess) {
        onTriggerSuccess(result.pipelineRunId);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '触发流水线失败';
      setSnackbarMessage(errorMessage);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      
      if (onTriggerError) {
        onTriggerError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickTrigger = async () => {
    try {
      setLoading(true);
      
      const request: TriggerPipelineRequest = {
        organizationId,
        projectId,
        pipelineId,
      };

      const result = await api.triggerPipeline(request);
      
      setSnackbarMessage(`流水线触发成功！运行ID: ${result.pipelineRunId}`);
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
      
      if (onTriggerSuccess) {
        onTriggerSuccess(result.pipelineRunId);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '触发流水线失败';
      setSnackbarMessage(errorMessage);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      
      if (onTriggerError) {
        onTriggerError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box display="flex" style={{ gap: '8px' }}>
        <Button
          variant={variant}
          color={color}
          disabled={disabled || loading}
          onClick={handleQuickTrigger}
          startIcon={<PlayArrowIcon />}
        >
          {loading ? '触发中...' : buttonText}
        </Button>
        
        <Button
          variant="outlined"
          disabled={disabled || loading}
          onClick={() => setDialogOpen(true)}
        >
          高级选项
        </Button>
      </Box>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>触发流水线构建</DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" style={{ gap: '16px', marginTop: '8px' }}>
            <TextField
              label="分支/标签"
              value={ref}
              onChange={(e) => setRef(e.target.value)}
              placeholder="main"
              helperText="指定要构建的分支或标签，默认为 main"
              fullWidth
            />

            <Box>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                <Typography variant="subtitle2">环境变量</Typography>
                <Button
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={handleAddVariable}
                >
                  添加变量
                </Button>
              </Box>

              {variables.map((variable, index) => (
                <Box key={index} display="flex" alignItems="center" style={{ gap: '8px', marginBottom: '8px' }}>
                  <TextField
                    label="变量名"
                    value={variable.key}
                    onChange={(e) => handleVariableChange(index, 'key', e.target.value)}
                    size="small"
                    style={{ flex: 1 }}
                  />
                  <TextField
                    label="变量值"
                    value={variable.value}
                    onChange={(e) => handleVariableChange(index, 'value', e.target.value)}
                    size="small"
                    style={{ flex: 1 }}
                  />
                  <IconButton
                    size="small"
                    onClick={() => handleRemoveVariable(index)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              ))}

              {variables.length === 0 && (
                <Typography variant="body2" color="textSecondary">
                  暂无环境变量
                </Typography>
              )}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>取消</Button>
          <Button
            onClick={handleTrigger}
            variant="contained"
            color="primary"
            disabled={loading}
            startIcon={<PlayArrowIcon />}
          >
            {loading ? '触发中...' : '触发构建'}
          </Button>
        </DialogActions>
      </Dialog>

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
    </>
  );
};