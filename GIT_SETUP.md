# Git 设置指南

## 📋 Git 配置文件说明

### `.gitignore`
忽略不需要版本控制的文件：
- `node_modules/` - 依赖包目录
- `dist/` 和 `dist-types/` - 构建输出
- `.env*` - 环境变量文件
- 各种缓存和临时文件
- IDE 和编辑器配置文件

### `.gitattributes`
确保跨平台文件格式一致性：
- 自动检测文本文件
- 统一行结束符（LF）
- 二进制文件标记
- 导出时排除测试文件

## 🚀 初始化 Git 仓库

### 1. 初始化仓库
```bash
git init
```

### 2. 添加远程仓库
```bash
# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/your-username/backstage-plugin-aliyun-devops.git
```

### 3. 首次提交
```bash
# 添加所有文件
git add .

# 提交
git commit -m "feat: initial commit - Aliyun DevOps Backstage plugin

- Add configuration management system
- Add pipeline status display component
- Add pipeline trigger functionality
- Add auto-config components
- Add comprehensive documentation
- Support Node.js 21.7.3
- Full TypeScript support"

# 推送到远程仓库
git push -u origin main
```

## 📝 提交规范

建议使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

### 提交类型
- `feat:` - 新功能
- `fix:` - 修复bug
- `docs:` - 文档更新
- `style:` - 代码格式化
- `refactor:` - 代码重构
- `test:` - 测试相关
- `chore:` - 构建过程或辅助工具的变动

### 示例提交信息
```bash
# 新功能
git commit -m "feat: add pipeline trigger with custom parameters"

# 修复bug
git commit -m "fix: resolve TypeScript compilation errors"

# 文档更新
git commit -m "docs: update deployment guide with new examples"

# 代码重构
git commit -m "refactor: simplify configuration client implementation"
```

## 🌿 分支策略

### 主要分支
- `main` - 主分支，稳定版本
- `develop` - 开发分支，最新功能

### 功能分支
```bash
# 创建功能分支
git checkout -b feature/new-component

# 开发完成后合并
git checkout main
git merge feature/new-component
git branch -d feature/new-component
```

### 修复分支
```bash
# 创建修复分支
git checkout -b hotfix/critical-bug

# 修复完成后合并
git checkout main
git merge hotfix/critical-bug
git branch -d hotfix/critical-bug
```

## 🏷️ 版本标签

### 创建版本标签
```bash
# 创建带注释的标签
git tag -a v0.1.0 -m "Release version 0.1.0

- Initial release
- Core functionality implemented
- Documentation complete"

# 推送标签
git push origin v0.1.0
```

### 版本号规范
遵循 [Semantic Versioning](https://semver.org/)：
- `v0.1.0` - 初始版本
- `v0.1.1` - 补丁版本（bug修复）
- `v0.2.0` - 次要版本（新功能）
- `v1.0.0` - 主要版本（重大更改）

## 📦 发布流程

### 1. 准备发布
```bash
# 确保代码最新
git pull origin main

# 运行测试
yarn test

# 构建项目
yarn build

# 验证构建
./quick-verify.bat
```

### 2. 创建发布
```bash
# 更新版本号
npm version patch  # 或 minor, major

# 推送更改和标签
git push origin main --tags
```

### 3. 发布到 npm（可选）
```bash
# 发布到 npm
npm publish
```

## 🔒 .gitignore 重要说明

### 已忽略的重要文件
- **构建输出** (`dist/`, `dist-types/`) - 每次构建都会重新生成
- **依赖包** (`node_modules/`) - 通过 package.json 管理
- **环境变量** (`.env*`) - 包含敏感信息，不应提交
- **缓存文件** - 提高性能但不需要版本控制

### 保留的重要文件
- **源代码** (`src/`) - 核心代码
- **配置文件** (`package.json`, `tsconfig.json` 等)
- **文档** (`*.md`) - 项目文档
- **示例** (`usage-example.tsx`) - 使用示例

## 🤝 协作开发

### 克隆项目
```bash
git clone https://github.com/your-username/backstage-plugin-aliyun-devops.git
cd backstage-plugin-aliyun-devops
yarn install
```

### 贡献代码
1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 创建 Pull Request

### 同步上游更改
```bash
# 添加上游仓库
git remote add upstream https://github.com/original-owner/backstage-plugin-aliyun-devops.git

# 获取上游更改
git fetch upstream
git checkout main
git merge upstream/main
```

现在你的项目已经完全配置好 Git，可以开始版本控制了！🎉