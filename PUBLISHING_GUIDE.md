# 插件发布指南

本指南将帮助你将阿里云 DevOps Backstage 插件发布到不同的平台和环境。

## 📋 发布前准备

### 1. 验证插件完整性
```bash
# 运行快速验证
./quick-verify.bat

# 检查构建
yarn build

# 运行测试
yarn test

# 代码检查
yarn lint
```

### 2. 更新版本信息
```bash
# 更新版本号（选择其一）
npm version patch   # 0.1.0 -> 0.1.1 (bug修复)
npm version minor   # 0.1.0 -> 0.2.0 (新功能)
npm version major   # 0.1.0 -> 1.0.0 (重大更改)
```

### 3. 更新文档
确保以下文档是最新的：
- `README.md` - 使用说明
- `DEPLOYMENT_GUIDE.md` - 部署指南
- `FEATURE_DEMO.md` - 功能演示
- `package.json` - 版本和描述信息

## 🚀 发布方式

### 方式1: NPM 公共仓库发布

#### 准备工作
```bash
# 登录 NPM（如果还没有账号，先注册）
npm login

# 验证登录状态
npm whoami
```

#### 更新 package.json
```json
{
  "name": "@your-org/backstage-plugin-aliyun-devops",
  "version": "0.1.0",
  "description": "Backstage plugin for Aliyun DevOps integration",
  "keywords": [
    "backstage",
    "plugin",
    "aliyun",
    "devops",
    "ci-cd",
    "pipeline"
  ],
  "homepage": "https://github.com/your-username/backstage-plugin-aliyun-devops#readme",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/your-username/backstage-plugin-aliyun-devops.git"
  },
  "bugs": {
    "url": "https://github.com/your-username/backstage-plugin-aliyun-devops/issues"
  },
  "author": "Your Name <your.email@example.com>",
  "license": "Apache-2.0",
  "publishConfig": {
    "access": "public",
    "registry": "https://registry.npmjs.org/"
  }
}
```

#### 发布到 NPM
```bash
# 构建项目
yarn build

# 发布
npm publish

# 或者使用 yarn
yarn publish
```

### 方式2: GitHub Packages 发布

#### 配置 .npmrc
```bash
# 创建 .npmrc 文件
echo "@your-org:registry=https://npm.pkg.github.com" > .npmrc
```

#### 更新 package.json
```json
{
  "name": "@your-org/backstage-plugin-aliyun-devops",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  }
}
```

#### 发布到 GitHub Packages
```bash
# 使用 GitHub Token 登录
npm login --scope=@your-org --registry=https://npm.pkg.github.com

# 发布
npm publish
```

### 方式3: 私有 NPM 仓库发布

#### 配置私有仓库
```bash
# 设置私有仓库地址
npm config set registry https://your-private-registry.com

# 或者在 .npmrc 中配置
echo "registry=https://your-private-registry.com" > .npmrc
```

#### 发布到私有仓库
```bash
npm publish
```

### 方式4: Git 仓库直接安装

#### 推送到 Git 仓库
```bash
git add .
git commit -m "feat: release version 0.1.0"
git tag v0.1.0
git push origin main --tags
```

#### 用户安装方式
```bash
# 从 GitHub 安装
yarn add https://github.com/your-username/backstage-plugin-aliyun-devops.git

# 从特定分支安装
yarn add https://github.com/your-username/backstage-plugin-aliyun-devops.git#main

# 从特定标签安装
yarn add https://github.com/your-username/backstage-plugin-aliyun-devops.git#v0.1.0
```

## 📦 发布清单

### 发布前检查
- [ ] 代码已提交到 Git
- [ ] 版本号已更新
- [ ] 构建成功
- [ ] 测试通过
- [ ] 文档已更新
- [ ] CHANGELOG 已更新

### package.json 必需字段
- [ ] `name` - 包名称
- [ ] `version` - 版本号
- [ ] `description` - 描述
- [ ] `main` - 入口文件
- [ ] `types` - 类型定义文件
- [ ] `files` - 包含的文件
- [ ] `keywords` - 关键词
- [ ] `author` - 作者信息
- [ ] `license` - 许可证
- [ ] `repository` - 仓库地址

## 🏷️ 版本管理

### 语义化版本控制
遵循 [Semantic Versioning](https://semver.org/) 规范：

- **MAJOR** (1.0.0): 不兼容的 API 更改
- **MINOR** (0.1.0): 向后兼容的功能添加
- **PATCH** (0.0.1): 向后兼容的 bug 修复

### 版本发布流程
```bash
# 1. 开发完成，提交代码
git add .
git commit -m "feat: add new feature"

# 2. 更新版本
npm version minor

# 3. 推送代码和标签
git push origin main --tags

# 4. 发布到 NPM
npm publish

# 5. 创建 GitHub Release（可选）
# 在 GitHub 上创建 Release，包含更新日志
```

## 📝 创建 CHANGELOG

创建 `CHANGELOG.md` 文件：

```markdown
# Changelog

All notable changes to this project will be documented in this file.

## [0.1.0] - 2025-01-15

### Added
- Initial release of Aliyun DevOps Backstage plugin
- Configuration management system
- Pipeline status display component (DevopsPipelineCard)
- Pipeline trigger functionality (DevopsTriggerButton)
- Auto-configuration components (WithConfig versions)
- Comprehensive documentation and examples
- Node.js 21.7.3 compatibility
- TypeScript support with complete type definitions

### Features
- User-friendly configuration interface
- Real-time pipeline status updates
- One-click pipeline triggering
- Custom branch and parameter support
- Secure token storage using localStorage
- Material-UI based modern interface
- Error handling and retry mechanisms

### Documentation
- Complete README with API reference
- Deployment guide for Backstage integration
- Feature demonstration and use cases
- Installation troubleshooting guide
- Build success summary and verification

### Technical
- Full TypeScript implementation
- Jest testing framework setup
- ESLint code quality checks
- Backstage plugin architecture compliance
- Cross-platform compatibility (Windows/macOS/Linux)
```

## 🚀 自动化发布

### GitHub Actions 工作流

创建 `.github/workflows/publish.yml`:

```yaml
name: Publish Package

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
          
      - name: Install dependencies
        run: yarn install --frozen-lockfile
        
      - name: Run tests
        run: yarn test
        
      - name: Build package
        run: yarn build
        
      - name: Publish to NPM
        run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

### 设置 NPM Token
1. 在 NPM 创建访问令牌
2. 在 GitHub 仓库设置中添加 `NPM_TOKEN` secret

## 📊 发布后验证

### 验证发布成功
```bash
# 检查 NPM 上的包
npm view @your-org/backstage-plugin-aliyun-devops

# 在新项目中测试安装
mkdir test-install
cd test-install
npm init -y
npm install @your-org/backstage-plugin-aliyun-devops
```

### 创建示例项目
```bash
# 创建示例项目展示插件使用
mkdir backstage-plugin-aliyun-devops-example
cd backstage-plugin-aliyun-devops-example

# 初始化 Backstage 应用
npx @backstage/create-app@latest

# 安装插件
cd packages/app
yarn add @your-org/backstage-plugin-aliyun-devops
```

## 📢 推广和文档

### 1. 更新 README
在 README 中添加安装徽章：
```markdown
[![npm version](https://badge.fury.io/js/@your-org%2Fbackstage-plugin-aliyun-devops.svg)](https://badge.fury.io/js/@your-org%2Fbackstage-plugin-aliyun-devops)
[![Downloads](https://img.shields.io/npm/dm/@your-org/backstage-plugin-aliyun-devops.svg)](https://www.npmjs.com/package/@your-org/backstage-plugin-aliyun-devops)
```

### 2. 社区分享
- 在 Backstage 社区分享插件
- 写博客介绍插件功能
- 在相关技术论坛发布

### 3. 维护和支持
- 及时回复 GitHub Issues
- 定期更新依赖
- 根据用户反馈改进功能

## 🔄 持续维护

### 定期更新
```bash
# 检查过时的依赖
npm outdated

# 更新依赖
yarn upgrade

# 安全审计
npm audit
npm audit fix
```

### 监控使用情况
- NPM 下载统计
- GitHub Stars 和 Forks
- 用户反馈和 Issues

## 🚨 常见发布问题

### Node.js 版本冲突
如果遇到 "Class extends value undefined is not a constructor" 错误：

```bash
# 使用修复脚本
./fix-npm-version-conflict.bat

# 或手动解决
npm install -g npm@latest

# 推荐使用 Yarn 发布
./publish-with-yarn.bat
```

### NPM 登录问题
```bash
# 检查登录状态
npm whoami

# 重新登录
npm login

# 检查 registry
npm config get registry
```

### 包名冲突
```bash
# 检查包是否已存在
npm view @your-org/backstage-plugin-aliyun-devops

# 更改包名或版本号
npm version patch
```

## 📞 获取帮助

如果在发布过程中遇到问题：

1. **NPM 发布问题**: 查看 [NPM 文档](https://docs.npmjs.com/cli/v8/commands/npm-publish)
2. **GitHub Packages**: 查看 [GitHub Packages 文档](https://docs.github.com/en/packages)
3. **Backstage 插件**: 查看 [Backstage 插件开发文档](https://backstage.io/docs/plugins/)
4. **版本冲突**: 运行 `./fix-npm-version-conflict.bat` 自动修复

---

现在你已经准备好发布你的插件了！选择适合你的发布方式，开始分享你的工作成果吧！🎉