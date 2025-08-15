@echo off
REM 发布准备脚本

echo 🚀 准备发布 Backstage 阿里云 DevOps 插件
echo ========================================

echo 📋 步骤 1: 环境检查...
node --version
yarn --version
echo.

echo 🧹 步骤 2: 清理环境...
if exist "dist" rmdir /s /q dist
if exist "dist-types" rmdir /s /q dist-types
yarn cache clean >nul 2>&1
echo ✅ 环境清理完成

echo.
echo 📦 步骤 3: 安装依赖...
yarn install --frozen-lockfile
if %errorlevel% neq 0 (
    echo ❌ 依赖安装失败
    goto :end
)
echo ✅ 依赖安装完成

echo.
echo 🔍 步骤 4: 代码检查...
yarn lint
if %errorlevel% neq 0 (
    echo ❌ 代码检查失败，请修复后重试
    goto :end
)
echo ✅ 代码检查通过

echo.
echo 🧪 步骤 5: 运行测试...
yarn test --passWithNoTests
if %errorlevel% neq 0 (
    echo ❌ 测试失败，请修复后重试
    goto :end
)
echo ✅ 测试通过

echo.
echo 🔨 步骤 6: 构建项目...
yarn build
if %errorlevel% neq 0 (
    echo ❌ 构建失败，请检查错误信息
    goto :end
)
echo ✅ 构建成功

echo.
echo ✅ 步骤 7: 验证构建输出...
if exist "dist\index.esm.js" (
    echo ✅ 主构建文件存在
) else (
    echo ❌ 主构建文件缺失
    goto :end
)

if exist "dist\index.d.ts" (
    echo ✅ 类型定义文件存在
) else (
    echo ❌ 类型定义文件缺失
    goto :end
)

echo.
echo 📊 步骤 8: 包信息检查...
echo 包名称:
findstr "name" package.json
echo 版本号:
findstr "version" package.json
echo 描述:
findstr "description" package.json

echo.
echo 📋 步骤 9: 文件大小检查...
for %%A in (dist\index.esm.js) do echo 主文件大小: %%~zA bytes
for %%A in (dist\index.d.ts) do echo 类型文件大小: %%~zA bytes

echo.
echo 🎉 发布准备完成！
echo.
echo 📋 发布检查清单:
echo    ✅ 环境清理完成
echo    ✅ 依赖安装成功
echo    ✅ 代码检查通过
echo    ✅ 测试执行成功
echo    ✅ 项目构建成功
echo    ✅ 构建文件完整
echo.
echo 🚀 现在可以发布:
echo.
echo    方式1 - NPM 公共仓库:
echo    npm login
echo    npm publish
echo.
echo    方式2 - GitHub Packages:
echo    配置 .npmrc 后执行 npm publish
echo.
echo    方式3 - Git 标签发布:
echo    git tag v0.1.0
echo    git push origin v0.1.0
echo.
echo 📚 详细发布指南请查看: PUBLISHING_GUIDE.md

goto :end

:end
echo.
pause