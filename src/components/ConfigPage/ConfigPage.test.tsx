import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ConfigPage } from './ConfigPage';

// Mock the API
const mockConfigApi = {
  getConfig: jest.fn(),
  saveConfig: jest.fn(),
  clearConfig: jest.fn(),
};

// Mock the useApi hook
jest.mock('@backstage/core-plugin-api', () => ({
  useApi: () => mockConfigApi,
}));

describe('ConfigPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state initially', () => {
    mockConfigApi.getConfig.mockReturnValue(new Promise(() => {}));
    
    render(<ConfigPage />);

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('renders configuration form when loaded', async () => {
    mockConfigApi.getConfig.mockResolvedValue({});
    
    render(<ConfigPage />);

    await waitFor(() => {
      expect(screen.getByText('阿里云 DevOps 配置')).toBeInTheDocument();
    });

    expect(screen.getByLabelText('个人访问令牌')).toBeInTheDocument();
    expect(screen.getByLabelText('组织 ID')).toBeInTheDocument();
    expect(screen.getByLabelText('项目 ID')).toBeInTheDocument();
    expect(screen.getByLabelText('API 端点')).toBeInTheDocument();
  });

  it('loads existing configuration', async () => {
    const existingConfig = {
      accessToken: 'test-token',
      organizationId: 'test-org',
      projectId: 'test-project',
      endpoint: 'https://test.endpoint.com',
    };
    
    mockConfigApi.getConfig.mockResolvedValue(existingConfig);
    
    render(<ConfigPage />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('test-org')).toBeInTheDocument();
    });

    expect(screen.getByDisplayValue('test-project')).toBeInTheDocument();
    expect(screen.getByDisplayValue('https://test.endpoint.com')).toBeInTheDocument();
  });

  it('saves configuration when form is submitted', async () => {
    mockConfigApi.getConfig.mockResolvedValue({});
    mockConfigApi.saveConfig.mockResolvedValue(undefined);
    
    render(<ConfigPage />);

    await waitFor(() => {
      expect(screen.getByLabelText('个人访问令牌')).toBeInTheDocument();
    });

    // 填写表单
    fireEvent.change(screen.getByLabelText('个人访问令牌'), {
      target: { value: 'new-token' },
    });
    fireEvent.change(screen.getByLabelText('组织 ID'), {
      target: { value: 'new-org' },
    });
    fireEvent.change(screen.getByLabelText('项目 ID'), {
      target: { value: 'new-project' },
    });

    // 点击保存
    fireEvent.click(screen.getByText('保存配置'));

    await waitFor(() => {
      expect(mockConfigApi.saveConfig).toHaveBeenCalledWith({
        accessToken: 'new-token',
        organizationId: 'new-org',
        projectId: 'new-project',
        endpoint: '',
      });
    });
  });

  it('disables save button when access token is empty', async () => {
    mockConfigApi.getConfig.mockResolvedValue({});
    
    render(<ConfigPage />);

    await waitFor(() => {
      expect(screen.getByText('保存配置')).toBeDisabled();
    });
  });
});