# 快速发布指南

遇到 Node.js 版本冲突？这里是快速解决方案！

## 🚨 问题：NPM 版本冲突

错误信息：
```
TypeError: Class extends value undefined is not a constructor or null
```

**原因**: Node.js 21.7.3 与旧版本 NPM 不兼容

## ⚡ 快速解决方案

### 方案1: 使用 Yarn 发布（推荐）
```bash
# 1. 检查 Yarn
yarn --version

# 2. 登录 NPM（如果还没有）
npm login

# 3. 使用 Yarn 发布
./publish-with-yarn.bat
```

### 方案2: 修复 NPM
```bash
# 运行修复脚本
./fix-npm-version-conflict.bat

# 或手动修复
npm install -g npm@latest
```

### 方案3: 切换 Node.js 版本
```bash
# 切换到 Node.js 18
nvm use 18

# 发布
npm publish

# 切换回 Node.js 21
nvm use 21
```

## 🎯 推荐发布流程

### 1. 准备发布
```bash
./prepare-release.bat
```

### 2. 发布（选择一种）
```bash
# 选项A: 使用 Yarn（推荐）
./publish-with-yarn.bat

# 选项B: 使用 NPM
npm publish

# 选项C: GitHub Packages
echo "@your-org:registry=https://npm.pkg.github.com" > .npmrc
npm publish
```

### 3. 验证发布
```bash
npm view @internal/backstage-plugin-aliyun-devops
```

## 🔧 故障排除

### 检查环境
```bash
node --version  # 应该是 21.7.3
npm --version   # 应该是最新版本
yarn --version  # 应该可用
```

### 清理缓存
```bash
npm cache clean --force
yarn cache clean
```

### 检查登录
```bash
npm whoami  # 应该显示你的用户名
```

## 📦 替代发布方式

如果 NPM 发布仍有问题：

### Git 标签发布
```bash
git tag v0.1.0
git push origin v0.1.0
```

用户可以这样安装：
```bash
yarn add https://github.com/your-username/backstage-plugin-aliyun-devops.git#v0.1.0
```

### 本地文件发布
```bash
# 打包
npm pack

# 用户安装
yarn add file:./backstage-plugin-aliyun-devops-0.1.0.tgz
```

## 🎉 发布成功后

1. **创建 GitHub Release**
2. **更新文档**
3. **通知团队**
4. **分享到社区**

---

**需要帮助？** 查看完整的 [PUBLISHING_GUIDE.md](PUBLISHING_GUIDE.md)