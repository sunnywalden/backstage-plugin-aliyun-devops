@echo off
REM 详细检查发布状态

echo 📊 详细发布状态检查
echo ====================

echo 🔍 1. 本地环境检查...
echo Node.js 版本:
node --version
echo NPM 版本:
npm --version
echo Yarn 版本:
yarn --version
echo.

echo 🔍 2. 包信息检查...
findstr "name\|version\|description" package.json
echo.

echo 🔍 3. 构建文件检查...
if exist "dist" (
    echo ✅ dist 目录存在
    dir dist /b
) else (
    echo ❌ dist 目录不存在
)

if exist "dist-types" (
    echo ✅ dist-types 目录存在
    dir dist-types /b
) else (
    echo ❌ dist-types 目录不存在
)
echo.

echo 🔍 4. NPM 登录状态...
npm whoami >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ 已登录 NPM
    echo 用户: 
    npm whoami
) else (
    echo ❌ 未登录 NPM
    echo 请运行: npm login
)
echo.

echo 🔍 5. NPM Registry 检查...
echo 当前 Registry:
npm config get registry
echo.

echo 🔍 6. 包发布状态检查...
echo 正在查询 NPM...

REM 从 package.json 获取包名
for /f "tokens=2 delims=:," %%a in ('findstr "name" package.json') do (
    set "pkg_name=%%a"
)
set "pkg_name=%pkg_name: =%"
set "pkg_name=%pkg_name:"=%"

echo 查询包: %pkg_name%

npm view %pkg_name% >temp_npm_output.txt 2>&1
if %errorlevel% equ 0 (
    echo ✅ 包已发布!
    echo.
    echo 📊 包信息:
    type temp_npm_output.txt
    echo.
    
    echo 📈 下载统计:
    npm view %pkg_name% dist.tarball
    
    echo.
    echo 🔗 NPM 页面:
    echo https://www.npmjs.com/package/%pkg_name%
    
) else (
    echo ❌ 包未发布或查询失败
    echo.
    echo 错误信息:
    type temp_npm_output.txt
    echo.
    echo 💡 可能的原因:
    echo - 包尚未发布
    echo - 包名不正确
    echo - 网络连接问题
    echo - 发布到了私有仓库
)

if exist temp_npm_output.txt del temp_npm_output.txt

echo.
echo 🔍 7. Git 状态检查...
git status --porcelain >nul 2>&1
if %errorlevel% equ 0 (
    echo Git 仓库状态:
    git status --short
    echo.
    echo 最新提交:
    git log --oneline -1
    echo.
    echo Git 标签:
    git tag -l | findstr "v"
) else (
    echo ❌ 不是 Git 仓库或 Git 不可用
)

echo.
echo 🔍 8. 发布历史检查...
if exist "CHANGELOG.md" (
    echo ✅ CHANGELOG.md 存在
) else (
    echo ❌ CHANGELOG.md 不存在
)

if exist "LICENSE" (
    echo ✅ LICENSE 文件存在
) else (
    echo ❌ LICENSE 文件不存在
)

echo.
echo 📋 发布状态总结:
echo ==================

REM 计算发布就绪度分数
set /a score=0
set /a total=8

if exist "dist\index.esm.js" set /a score+=1
if exist "dist\index.d.ts" set /a score+=1
npm whoami >nul 2>&1
if %errorlevel% equ 0 set /a score+=1
npm view %pkg_name% >nul 2>&1
if %errorlevel% equ 0 set /a score+=2
if exist "CHANGELOG.md" set /a score+=1
if exist "LICENSE" set /a score+=1
git status >nul 2>&1
if %errorlevel% equ 0 set /a score+=1

echo 发布就绪度: %score%/%total%

if %score% geq 6 (
    echo ✅ 发布状态良好!
) else if %score% geq 4 (
    echo ⚠️ 发布部分完成，需要检查
) else (
    echo ❌ 发布可能失败，需要重新发布
)

echo.
echo 🎯 建议操作:
if %score% geq 6 (
    echo - 创建 GitHub Release
    echo - 更新文档
    echo - 通知团队
) else (
    echo - 检查发布错误
    echo - 重新运行 ./publish-with-yarn.bat
    echo - 查看 PUBLISHING_GUIDE.md
)

echo.
pause