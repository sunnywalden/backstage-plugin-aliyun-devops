@echo off
REM 修复 NPM 版本冲突问题

echo 🔧 修复 NPM 版本冲突问题
echo ===========================

echo 📋 当前环境检查:
echo Node.js 版本:
node --version
echo NPM 版本:
npm --version
echo NPM 路径:
where npm

echo.
echo 🔍 问题分析:
echo 检测到 Node.js 21.7.3 但 NPM 来自 18.19.0 路径
echo 这会导致版本不兼容错误

echo.
echo 💡 解决方案 1: 重新安装 NPM
echo 为当前 Node.js 版本重新安装 NPM...
npm install -g npm@latest
if %errorlevel% equ 0 (
    echo ✅ NPM 重新安装成功
    goto :test_npm
) else (
    echo ❌ NPM 重新安装失败，尝试其他方案...
)

echo.
echo 💡 解决方案 2: 使用 Yarn 发布
echo Yarn 通常更稳定，建议使用 Yarn 进行发布
yarn --version
if %errorlevel% equ 0 (
    echo ✅ Yarn 可用，建议使用 yarn publish
    goto :yarn_solution
) else (
    echo ❌ Yarn 不可用
)

echo.
echo 💡 解决方案 3: 切换到 Node.js 18
echo 使用 nvm 切换到 Node.js 18 版本
nvm use 18
if %errorlevel% equ 0 (
    echo ✅ 已切换到 Node.js 18
    node --version
    npm --version
    goto :test_npm
) else (
    echo ❌ 无法切换 Node.js 版本
)

:test_npm
echo.
echo 🧪 测试 NPM 功能...
npm --version
if %errorlevel% equ 0 (
    echo ✅ NPM 工作正常
    goto :success
) else (
    echo ❌ NPM 仍有问题
    goto :yarn_solution
)

:yarn_solution
echo.
echo 🎯 推荐使用 Yarn 发布:
echo.
echo 1. 登录 NPM (如果还没有):
echo    npm login
echo.
echo 2. 使用 Yarn 发布:
echo    yarn publish
echo.
echo 3. 或者使用 npm 但指定 registry:
echo    npm publish --registry https://registry.npmjs.org/
goto :end

:success
echo.
echo 🎉 NPM 版本冲突已解决!
echo.
echo 现在可以正常发布:
echo    npm publish
echo.
echo 或者使用 Yarn:
echo    yarn publish

:end
echo.
echo 📚 如果问题仍然存在:
echo 1. 完全重新安装 Node.js 21.7.3
echo 2. 清理 NPM 缓存: npm cache clean --force
echo 3. 使用 Yarn 替代 NPM
echo 4. 查看 PUBLISHING_GUIDE.md 了解更多发布方式
pause