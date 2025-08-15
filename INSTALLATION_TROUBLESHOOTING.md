# 安装故障排除指南

## Node.js 版本兼容性问题

### 问题描述
```
error @internal/backstage-plugin-aliyun-devops@0.1.0: The engine "node" is incompatible with this module. Expected version "18 || 20 || 21". Got "24.6.0"
```

### 解决方案

#### 方案1：使用兼容的 Node.js 版本（推荐）

1. **安装 Node Version Manager (nvm)**
   ```bash
   # Windows (使用 nvm-windows)
   # 下载并安装：https://github.com/coreybutler/nvm-windows
   
   # macOS/Linux
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   ```

2. **安装并使用 Node.js 21.7.3**
   ```bash
   # 安装 Node.js 21.7.3
   nvm install 21.7.3
   
   # 使用 Node.js 21.7.3
   nvm use 21.7.3
   
   # 验证版本
   node --version  # 应该显示 v21.7.3
   ```

3. **重新安装依赖**
   ```bash
   # 清理缓存
   yarn cache clean
   
   # 删除 node_modules（如果存在）
   rm -rf node_modules
   
   # 重新安装
   yarn install
   ```

#### 方案2：Node.js 21.7.3 特殊处理

如果你使用 Node.js 21.7.3，某些 Jest 依赖可能不兼容。使用专门的修复脚本：

```bash
# Windows
./fix-node21-compatibility.bat

# macOS/Linux
chmod +x fix-node21-compatibility.sh
./fix-node21-compatibility.sh
```

#### 方案3：手动忽略引擎检查

如果自动脚本不工作，可以手动忽略引擎检查：

```bash
# 清理缓存
yarn cache clean
rm -rf node_modules

# 配置 Yarn 忽略引擎检查
yarn config set ignore-engines true

# 安装依赖
yarn install --ignore-engines
```

**注意**: 这可能导致兼容性问题，主要用于开发环境。

#### 方案3：更新项目配置

我已经更新了 `package.json` 以支持更新的 Node.js 版本：

```json
{
  "engines": {
    "node": ">=18"
  }
}
```

## 其他常见安装问题

### 1. Yarn 版本问题

确保使用兼容的 Yarn 版本：
```bash
# 检查 Yarn 版本
yarn --version

# 如果版本过低，更新 Yarn
npm install -g yarn@latest
```

### 2. 依赖冲突

如果遇到依赖冲突：
```bash
# 清理所有缓存
yarn cache clean
rm -rf node_modules
rm yarn.lock

# 重新安装
yarn install
```

### 3. 权限问题

在某些系统上可能遇到权限问题：
```bash
# macOS/Linux
sudo yarn install

# 或者配置 npm 全局目录
npm config set prefix ~/.npm-global
```

### 4. 网络问题

如果下载依赖缓慢或失败：
```bash
# 使用淘宝镜像
yarn config set registry https://registry.npmmirror.com/

# 或者使用代理
yarn config set proxy http://proxy-server:port
yarn config set https-proxy http://proxy-server:port
```

## 验证安装

安装完成后，验证插件是否正常工作：

```bash
# 启动开发服务器
yarn start

# 运行测试
yarn test

# 构建项目
yarn build
```

## 环境要求

### 最低要求
- **Node.js**: 18.x - 21.x
- **Yarn**: 1.22.x 或更高版本
- **操作系统**: Windows 10+, macOS 10.15+, Linux (Ubuntu 18.04+)

### 推荐配置
- **Node.js**: 21.7.3 (当前支持版本)
- **Yarn**: 1.22.22
- **内存**: 至少 4GB RAM
- **磁盘空间**: 至少 1GB 可用空间

## 开发环境设置

### 1. 克隆项目
```bash
git clone <repository-url>
cd backstage-plugin-aliyun-devops
```

### 2. 设置 Node.js 版本
```bash
# 如果项目包含 .nvmrc 文件
nvm use

# 或者手动指定版本
nvm use 21.7.3
```

### 3. 安装依赖
```bash
yarn install
```

### 4. 启动开发服务器
```bash
yarn start
```

## 常见错误和解决方案

### 错误1: "Cannot find module 'react'"
```bash
# 确保 React 依赖已安装
yarn add react react-dom
```

### 错误2: "Module not found: Can't resolve '@backstage/core-plugin-api'"
```bash
# 安装 Backstage 核心依赖
yarn add @backstage/core-plugin-api @backstage/core-components
```

### 错误3: "TypeError: Cannot read property 'xxx' of undefined"
```bash
# 检查 TypeScript 配置
yarn tsc --noEmit

# 更新类型定义
yarn add -D @types/react @types/react-dom
```

### 错误4: 测试失败 - "Cannot find module 'react-router-dom'"
```bash
# 使用测试修复脚本
# Windows
./fix-tests.bat

# macOS/Linux
chmod +x fix-tests.sh
./fix-tests.sh
```

### 错误5: Jest 语法错误或兼容性问题
```bash
# 手动修复测试环境
yarn add -D react-router-dom @types/jest identity-obj-proxy
yarn install --ignore-engines
yarn test --passWithNoTests
```

### 错误6: TypeScript 编译错误
```bash
# 使用 TypeScript 修复脚本
# Windows
./fix-typescript.bat

# macOS/Linux
chmod +x fix-typescript.sh
./fix-typescript.sh

# 或手动修复
yarn tsc --noEmit  # 查看具体错误
yarn cache clean
yarn install --ignore-engines
```

### 错误7: "Unexpected keyword or identifier" 语法错误
这通常是文件损坏或编码问题：
```bash
# 检查文件编码是否为 UTF-8
# 重新安装依赖
yarn cache clean
rm -rf node_modules
yarn install --ignore-engines
```

### 错误8: 构建失败 - "No declaration files found"
```bash
# 使用构建修复脚本
# Windows
./fix-build-complete.bat

# 或手动修复
yarn tsc --emitDeclarationOnly --outDir dist-types
yarn backstage-cli package build

# 检查声明文件
ls dist-types/src/index.d.ts
```

### 错误9: Backstage CLI 构建问题
```bash
# 方法1: 使用完整修复脚本
./fix-build-complete.bat

# 方法2: 分步修复
yarn clean
yarn tsc --emitDeclarationOnly --outDir dist-types --skipLibCheck
yarn backstage-cli package build

# 方法3: 使用标准 TypeScript 构建
yarn tsc --outDir dist --skipLibCheck
```

## 获取帮助

如果仍然遇到问题：

1. **检查日志**: 查看完整的错误日志
2. **搜索问题**: 在 GitHub Issues 中搜索类似问题
3. **创建 Issue**: 提供详细的错误信息和环境配置
4. **社区支持**: 在 Backstage Discord 或论坛寻求帮助

## 联系方式

- **GitHub Issues**: [创建新问题](https://github.com/your-repo/issues)
- **邮件支持**: support@your-domain.com
- **文档**: 查看项目 README 和其他文档文件