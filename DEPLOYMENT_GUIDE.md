# 部署指南

本指南将帮助你在 Backstage 应用中部署和配置阿里云 DevOps 插件。

## 前置条件

- Backstage 应用已经搭建完成
- Node.js 16+ 和 Yarn
- 阿里云账号和云效访问权限

## 安装步骤

### 1. 安装插件包

```bash
# 在 Backstage 应用根目录下
cd packages/app
yarn add @internal/backstage-plugin-aliyun-devops
```

### 2. 注册插件

在 `packages/app/src/App.tsx` 中添加插件：

```tsx
import { aliyunDevopsPlugin } from '@internal/backstage-plugin-aliyun-devops';

const app = createApp({
  apis,
  plugins: [
    // ... 其他插件
    aliyunDevopsPlugin,
  ],
});
```

### 3. 添加路由

在 `packages/app/src/App.tsx` 中添加路由：

```tsx
import { Route } from 'react-router';
import { 
  AliyunDevopsPage, 
  AliyunDevopsConfigPage 
} from '@internal/backstage-plugin-aliyun-devops';

const routes = (
  <FlatRoutes>
    {/* 其他路由 */}
    <Route path="/aliyun-devops" element={<AliyunDevopsPage />} />
    <Route path="/aliyun-devops/config" element={<AliyunDevopsConfigPage />} />
  </FlatRoutes>
);
```

### 4. 添加导航菜单

在 `packages/app/src/components/Root/Root.tsx` 中添加侧边栏菜单：

```tsx
import { SidebarItem } from '@backstage/core-components';
import CloudIcon from '@material-ui/icons/Cloud';

export const Root = ({ children }: PropsWithChildren<{}>) => (
  <SidebarPage>
    <Sidebar>
      {/* 其他菜单项 */}
      <SidebarItem icon={CloudIcon} to="aliyun-devops" text="云效 DevOps" />
    </Sidebar>
    {children}
  </SidebarPage>
);
```

## 配置插件

### 1. 获取阿里云访问令牌

1. 登录阿里云控制台
2. 进入云效 → 个人设置 → 个人访问令牌
3. 创建新的访问令牌，选择适当的权限范围
4. 复制生成的令牌

### 2. 在插件中配置

1. 启动 Backstage 应用
2. 访问 `/aliyun-devops` 页面
3. 点击"配置"按钮
4. 填入以下信息：
   - **个人访问令牌**: 步骤1中获取的令牌
   - **组织 ID**: 云效组织的唯一标识符
   - **项目 ID**: 默认项目的唯一标识符
   - **API 端点**: 留空使用默认值

### 3. 获取组织和项目 ID

在云效控制台的项目页面 URL 中可以找到：
```
https://devops.aliyun.com/organizations/[组织ID]/projects/[项目ID]
```

## 在实体页面中集成

### 方式一：使用自动配置组件

在 `packages/app/src/components/catalog/EntityPage.tsx` 中：

```tsx
import { 
  DevopsPipelineCardWithConfig, 
  DevopsTriggerButtonWithConfig 
} from '@internal/backstage-plugin-aliyun-devops';

const serviceEntityPage = (
  <EntityLayout>
    <EntityLayout.Route path="/devops" title="DevOps">
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <DevopsPipelineCardWithConfig
            pipelineId="your-pipeline-id"
            title="构建状态"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <DevopsTriggerButtonWithConfig
            pipelineId="your-pipeline-id"
            buttonText="触发部署"
          />
        </Grid>
      </Grid>
    </EntityLayout.Route>
  </EntityLayout>
);
```

### 方式二：从实体注解获取配置

在 `catalog-info.yaml` 中添加注解：

```yaml
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: my-service
  annotations:
    aliyun.com/devops-organization-id: "your-organization-id"
    aliyun.com/devops-project-id: "your-project-id"  
    aliyun.com/devops-pipeline-id: "your-pipeline-id"
```

然后在组件中使用：

```tsx
import { useEntity } from '@backstage/plugin-catalog-react';

const { entity } = useEntity();
const organizationId = entity.metadata.annotations?.['aliyun.com/devops-organization-id'];
const projectId = entity.metadata.annotations?.['aliyun.com/devops-project-id'];
const pipelineId = entity.metadata.annotations?.['aliyun.com/devops-pipeline-id'];
```

## 故障排除

### 常见问题

1. **插件页面显示"请先配置"**
   - 检查是否已正确配置访问令牌
   - 确认组织 ID 和项目 ID 正确

2. **API 调用失败**
   - 检查访问令牌是否有效
   - 确认网络连接正常
   - 检查 API 端点配置

3. **流水线列表为空**
   - 确认项目中存在流水线
   - 检查访问权限

### 调试模式

在浏览器开发者工具中查看控制台日志和网络请求，可以帮助诊断问题。

## 安全注意事项

- 访问令牌存储在浏览器本地存储中
- 不要在代码中硬编码访问令牌
- 定期更新访问令牌
- 为访问令牌设置适当的权限范围

## 更新插件

```bash
# 更新到最新版本
yarn upgrade @internal/backstage-plugin-aliyun-devops

# 重启应用
yarn dev
```