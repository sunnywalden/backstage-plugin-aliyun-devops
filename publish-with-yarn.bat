@echo off
REM 使用 Yarn 发布插件

echo 🚀 使用 Yarn 发布 Backstage 插件
echo ===============================

echo 📋 环境检查:
echo Node.js:
node --version
echo Yarn:
yarn --version

echo.
echo 🔍 检查是否已登录 NPM...
npm whoami >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ 已登录 NPM
    npm whoami
) else (
    echo ❌ 未登录 NPM，请先登录
    echo 运行: npm login
    goto :end
)

echo.
echo 📦 检查包信息...
echo 包名:
findstr "name" package.json
echo 版本:
findstr "version" package.json

echo.
echo 🔨 运行发布前检查...
echo 1. 清理构建...
if exist "dist" rmdir /s /q dist
if exist "dist-types" rmdir /s /q dist-types

echo 2. 重新构建...
yarn build
if %errorlevel% neq 0 (
    echo ❌ 构建失败
    goto :end
)

echo 3. 验证构建输出...
if exist "dist\index.esm.js" (
    echo ✅ 主文件存在
) else (
    echo ❌ 主文件缺失
    goto :end
)

if exist "dist\index.d.ts" (
    echo ✅ 类型文件存在
) else (
    echo ❌ 类型文件缺失
    goto :end
)

echo.
echo 🚀 使用 Yarn 发布...
yarn publish
if %errorlevel% equ 0 (
    echo ✅ 发布成功!
    goto :success
) else (
    echo ❌ Yarn 发布失败，尝试 NPM...
    npm publish
    if %errorlevel% equ 0 (
        echo ✅ NPM 发布成功!
        goto :success
    ) else (
        echo ❌ 发布失败
        goto :troubleshoot
    )
)

:success
echo.
echo 🎉 插件发布成功!
echo.
echo 📊 发布信息:
findstr "name\|version" package.json
echo.
echo 🔍 验证发布:
echo 运行以下命令验证:
echo npm view @internal/backstage-plugin-aliyun-devops
echo.
echo 📚 下一步:
echo 1. 创建 Git 标签: git tag v0.1.0
echo 2. 推送标签: git push origin v0.1.0
echo 3. 在 GitHub 创建 Release
echo 4. 更新文档和示例
goto :end

:troubleshoot
echo.
echo ⚠️ 发布失败故障排除:
echo.
echo 1. 检查网络连接
echo 2. 验证 NPM 登录状态: npm whoami
echo 3. 检查包名是否已存在: npm view @internal/backstage-plugin-aliyun-devops
echo 4. 尝试更改包名或版本号
echo 5. 检查 NPM registry: npm config get registry
echo.
echo 💡 替代发布方式:
echo 1. GitHub Packages: 配置 .npmrc 后发布
echo 2. 私有 registry: 配置私有仓库地址
echo 3. Git 标签: 直接通过 Git 分发
echo.
echo 📚 详细指南: PUBLISHING_GUIDE.md

:end
echo.
pause