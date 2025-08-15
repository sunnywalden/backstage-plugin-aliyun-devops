# 功能演示

本文档展示阿里云 DevOps 插件的主要功能和使用场景。

## 核心功能

### 1. 配置管理

#### 配置页面
- 用户友好的配置界面
- 安全的令牌输入（密码框）
- 实时配置验证
- 配置帮助和文档链接

```tsx
// 访问配置页面
<AliyunDevopsConfigPage />
```

#### 配置项说明
- **个人访问令牌**: 云效 API 访问凭证
- **组织 ID**: 云效组织标识符
- **项目 ID**: 默认项目标识符  
- **API 端点**: 云效服务端点（可选）

### 2. 流水线状态展示

#### DevopsPipelineCard 组件

```tsx
<DevopsPipelineCard
  organizationId="org-123"
  projectId="project-456"
  pipelineId="pipeline-789"
  title="主分支构建状态"
/>
```

**功能特性：**
- 显示最近5次流水线运行记录
- 实时状态更新（每10秒刷新正在运行的流水线）
- 可折叠的阶段和任务详情
- 状态图标和颜色编码
- 执行时长显示
- 日志查看功能

**状态类型：**
- ✅ SUCCESS - 成功
- ❌ FAILED - 失败  
- 🔄 RUNNING - 运行中
- ⏹️ CANCELED - 已取消
- ⏸️ PENDING - 等待中

### 3. 流水线触发

#### DevopsTriggerButton 组件

```tsx
<DevopsTriggerButton
  organizationId="org-123"
  projectId="project-456"
  pipelineId="pipeline-789"
  buttonText="部署到生产环境"
  color="primary"
  onTriggerSuccess={(runId) => {
    console.log('部署成功:', runId);
  }}
/>
```

**功能特性：**
- 一键快速触发
- 高级选项对话框
- 自定义分支/标签选择
- 环境变量配置
- 成功/失败回调处理
- 加载状态和用户反馈

#### 高级触发选项
- **分支/标签**: 指定要构建的代码分支
- **环境变量**: 动态添加构建参数
- **实时反馈**: 触发状态和结果通知

### 4. 自动配置组件

#### DevopsPipelineCardWithConfig

```tsx
<DevopsPipelineCardWithConfig
  pipelineId="pipeline-789"
  title="构建状态"
/>
```

#### DevopsTriggerButtonWithConfig

```tsx
<DevopsTriggerButtonWithConfig
  pipelineId="pipeline-789"
  buttonText="触发部署"
/>
```

**优势：**
- 自动从插件配置中获取组织和项目信息
- 简化组件使用，减少重复配置
- 统一的配置管理

## 使用场景

### 场景1：服务概览页面

```tsx
export const ServiceOverview = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <DevopsPipelineCardWithConfig
          pipelineId="main-build"
          title="主分支构建"
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <DevopsPipelineCardWithConfig
          pipelineId="release-build"
          title="发布构建"
        />
      </Grid>
    </Grid>
  );
};
```

### 场景2：部署控制面板

```tsx
export const DeploymentDashboard = () => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        部署管理
      </Typography>
      
      <Grid container spacing={2}>
        <Grid item>
          <DevopsTriggerButtonWithConfig
            pipelineId="deploy-dev"
            buttonText="部署到开发环境"
            color="default"
          />
        </Grid>
        <Grid item>
          <DevopsTriggerButtonWithConfig
            pipelineId="deploy-staging"
            buttonText="部署到测试环境"
            color="primary"
          />
        </Grid>
        <Grid item>
          <DevopsTriggerButtonWithConfig
            pipelineId="deploy-prod"
            buttonText="部署到生产环境"
            color="secondary"
          />
        </Grid>
      </Grid>
    </Box>
  );
};
```

### 场景3：实体页面集成

```tsx
// 在 EntityPage.tsx 中
const serviceEntityPage = (
  <EntityLayout>
    <EntityLayout.Route path="/" title="概览">
      <EntityOverviewContent />
    </EntityLayout.Route>
    
    <EntityLayout.Route path="/ci-cd" title="CI/CD">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <DevopsPipelineCardWithConfig
            pipelineId={entity.metadata.annotations?.['aliyun.com/pipeline-id']}
            title="构建和部署状态"
          />
        </Grid>
        <Grid item xs={12}>
          <Box display="flex" gap={2}>
            <DevopsTriggerButtonWithConfig
              pipelineId={entity.metadata.annotations?.['aliyun.com/pipeline-id']}
              buttonText="重新构建"
            />
          </Box>
        </Grid>
      </Grid>
    </EntityLayout.Route>
  </EntityLayout>
);
```

## 交互流程

### 首次使用流程
1. 用户访问插件页面
2. 系统检测到未配置，显示配置提示
3. 用户点击"立即配置"进入配置页面
4. 填写访问令牌和项目信息
5. 保存配置后返回主页面
6. 系统自动加载流水线数据

### 日常使用流程
1. 查看流水线运行状态
2. 点击展开查看详细信息
3. 查看执行日志
4. 根据需要触发新的构建
5. 监控构建进度

### 错误处理流程
1. API 调用失败时显示错误信息
2. 提供重试按钮
3. 配置问题时引导用户重新配置
4. 网络问题时显示友好提示

## 最佳实践

### 1. 配置管理
- 使用统一的配置页面管理所有设置
- 定期更新访问令牌
- 为不同环境配置不同的项目

### 2. 组件使用
- 优先使用自动配置组件
- 在实体注解中定义流水线 ID
- 合理设置刷新间隔

### 3. 用户体验
- 提供清晰的状态指示
- 使用适当的加载状态
- 实现错误恢复机制

### 4. 安全考虑
- 不在代码中硬编码敏感信息
- 使用最小权限原则配置访问令牌
- 定期审查和更新配置