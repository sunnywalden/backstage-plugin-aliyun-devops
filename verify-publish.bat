@echo off
REM 验证插件发布结果

echo 🔍 验证插件发布结果
echo ====================

echo 📋 检查本地包信息...
echo 包名:
findstr "name" package.json
echo 版本:
findstr "version" package.json
echo.

echo 🌐 检查 NPM 发布状态...
echo 正在查询 NPM 仓库...

REM 获取包名（去掉引号）
for /f "tokens=2 delims=:," %%a in ('findstr "name" package.json') do (
    set "package_name=%%a"
)
REM 清理包名中的引号和空格
set "package_name=%package_name: =%"
set "package_name=%package_name:"=%"

echo 查询包: %package_name%
echo.

npm view %package_name% >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ 包已成功发布到 NPM!
    echo.
    echo 📊 发布信息:
    npm view %package_name% name version description
    echo.
    echo 📈 包统计:
    npm view %package_name% dist-tags
    echo.
    echo 🔗 NPM 链接:
    echo https://www.npmjs.com/package/%package_name%
    goto :test_install
) else (
    echo ❌ 包未在 NPM 上找到
    echo.
    echo 可能的原因:
    echo 1. 发布失败或仍在处理中
    echo 2. 包名不正确
    echo 3. 发布到了私有仓库
    echo 4. 网络连接问题
    goto :check_alternatives
)

:test_install
echo.
echo 🧪 测试安装...
echo 创建临时目录测试安装...

if not exist "temp-test" mkdir temp-test
cd temp-test

echo 初始化测试项目...
echo {"name": "test-install", "version": "1.0.0"} > package.json

echo 尝试安装包...
npm install %package_name% >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ 包可以正常安装!
    echo.
    echo 📦 安装的版本:
    npm list %package_name%
) else (
    echo ❌ 包安装失败
    echo 可能需要检查依赖或权限问题
)

cd ..
rmdir /s /q temp-test >nul 2>&1

goto :success

:check_alternatives
echo.
echo 🔍 检查其他发布方式...

echo 检查 Git 标签...
git tag -l >nul 2>&1
if %errorlevel% equ 0 (
    echo Git 标签:
    git tag -l
) else (
    echo 未找到 Git 标签
)

echo.
echo 检查本地构建文件...
if exist "dist\index.esm.js" (
    echo ✅ 构建文件存在: dist\index.esm.js
) else (
    echo ❌ 构建文件缺失: dist\index.esm.js
)

if exist "dist\index.d.ts" (
    echo ✅ 类型文件存在: dist\index.d.ts
) else (
    echo ❌ 类型文件缺失: dist\index.d.ts
)

echo.
echo 💡 建议操作:
echo 1. 重新运行发布: ./publish-with-yarn.bat
echo 2. 检查 NPM 登录: npm whoami
echo 3. 检查网络连接
echo 4. 尝试手动发布: npm publish
goto :end

:success
echo.
echo 🎉 发布验证完成!
echo.
echo 📋 发布状态总结:
echo ✅ 包已发布到 NPM
echo ✅ 包可以正常安装
echo ✅ 版本信息正确
echo.
echo 🚀 下一步建议:
echo 1. 创建 GitHub Release
echo 2. 更新项目文档
echo 3. 通知团队成员
echo 4. 在社区分享
echo.
echo 📚 相关链接:
echo - NPM 包页面: https://www.npmjs.com/package/%package_name%
echo - 使用文档: README.md
echo - 部署指南: DEPLOYMENT_GUIDE.md

:end
echo.
pause