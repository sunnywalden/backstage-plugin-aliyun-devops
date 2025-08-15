# 项目结构

```
backstage-plugin-aliyun-devops/
├── package.json                    # 项目配置和依赖
├── README.md                       # 使用文档
├── DEPLOYMENT_GUIDE.md             # 部署指南
├── FEATURE_DEMO.md                 # 功能演示
├── BUILD_SUCCESS_SUMMARY.md        # 构建成功总结
├── INSTALLATION_TROUBLESHOOTING.md # 故障排除
├── PROJECT_STATUS.md               # 项目状态
├── usage-example.tsx               # 使用示例
├── quick-verify.bat                # 快速验证脚本
├── .eslintrc.js                   # ESLint 配置
├── tsconfig.json                  # TypeScript 配置
├── jest.config.js                 # Jest 测试配置
├── .nvmrc                         # Node.js 版本
├── dev/
│   └── index.tsx                  # 开发环境入口
└── src/
    ├── index.ts                   # 插件主入口
    ├── plugin.ts                  # 插件定义
    ├── routes.ts                  # 路由定义
    ├── setupTests.ts              # 测试配置
    ├── api/                       # API 层
    │   ├── index.ts
    │   ├── AliyunDevopsApi.ts     # API 接口定义
    │   ├── AliyunDevopsClient.ts  # API 客户端实现
    │   ├── ConfigApi.ts           # 配置API接口
    │   └── ConfigClient.ts        # 配置客户端实现
    └── components/                # 组件
        ├── index.ts
        ├── AliyunDevopsPage/      # 主页面
        ├── ConfigPage/            # 配置页面
        ├── DevopsPipelineCard/    # 流水线状态卡片
        ├── DevopsTriggerButton/   # 触发按钮
        ├── DevopsPipelineCardWithConfig/    # 自动配置版本
        └── DevopsTriggerButtonWithConfig/   # 自动配置版本
```

## 核心功能

### 🔧 配置管理
- 用户友好的配置界面
- 安全的访问令牌存储
- 组织和项目信息管理

### 📊 流水线监控
- 实时状态展示
- 执行历史查看
- 详细日志查看

### 🚀 流水线控制
- 一键触发构建
- 自定义分支和参数
- 成功/失败回调

### 🎯 易用性
- 自动配置组件
- TypeScript 支持
- 完整文档

## 技术特性

✅ **Backstage 插件架构** - 标准插件结构  
✅ **TypeScript 支持** - 完整类型定义  
✅ **Material-UI 界面** - 现代化UI组件  
✅ **实时状态更新** - 自动刷新机制  
✅ **错误处理** - 完善的错误处理  
✅ **Node.js 21.7.3 兼容** - 最新版本支持  
✅ **单元测试** - 基础测试覆盖  
✅ **开发环境** - 完整开发支持