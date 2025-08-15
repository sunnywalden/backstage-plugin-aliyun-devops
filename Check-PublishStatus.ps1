# PowerShell 发布状态检查脚本

Write-Host "🔍 检查插件发布状态" -ForegroundColor Green
Write-Host "===================" -ForegroundColor Green

# 1. 检查本地环境
Write-Host "`n📋 1. 环境检查..." -ForegroundColor Yellow
Write-Host "Node.js 版本: $(node --version)"
Write-Host "Yarn 版本: $(yarn --version)"

# 2. 检查包信息
Write-Host "`n📦 2. 包信息..." -ForegroundColor Yellow
$packageJson = Get-Content "package.json" | ConvertFrom-Json
Write-Host "包名: $($packageJson.name)"
Write-Host "版本: $($packageJson.version)"
Write-Host "描述: $($packageJson.description)"

# 3. 检查构建文件
Write-Host "`n🔨 3. 构建文件检查..." -ForegroundColor Yellow
$buildFiles = @(
    "dist/index.esm.js",
    "dist/index.d.ts",
    "dist-types/src/index.d.ts"
)

foreach ($file in $buildFiles) {
    if (Test-Path $file) {
        $size = (Get-Item $file).Length
        Write-Host "✅ $file ($size bytes)" -ForegroundColor Green
    } else {
        Write-Host "❌ $file (缺失)" -ForegroundColor Red
    }
}

# 4. 检查必要文件
Write-Host "`n📄 4. 必要文件检查..." -ForegroundColor Yellow
$requiredFiles = @(
    "README.md",
    "LICENSE", 
    "CHANGELOG.md",
    "package.json"
)

foreach ($file in $requiredFiles) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "❌ $file (缺失)" -ForegroundColor Red
    }
}

# 5. 尝试使用 Yarn 检查 NPM 状态
Write-Host "`n🌐 5. NPM 发布状态检查..." -ForegroundColor Yellow
Write-Host "包名: $($packageJson.name)"

try {
    # 使用 PowerShell 的 Invoke-RestMethod 查询 NPM API
    $npmUrl = "https://registry.npmjs.org/$($packageJson.name)"
    Write-Host "查询 URL: $npmUrl"
    
    $response = Invoke-RestMethod -Uri $npmUrl -Method Get -ErrorAction Stop
    
    Write-Host "✅ 包已发布到 NPM!" -ForegroundColor Green
    Write-Host "最新版本: $($response.'dist-tags'.latest)"
    Write-Host "发布时间: $($response.time[$response.'dist-tags'.latest])"
    Write-Host "NPM 页面: https://www.npmjs.com/package/$($packageJson.name)"
    
    $publishSuccess = $true
} catch {
    Write-Host "❌ 包未在 NPM 上找到或查询失败" -ForegroundColor Red
    Write-Host "错误: $($_.Exception.Message)"
    $publishSuccess = $false
}

# 6. Git 状态检查
Write-Host "`n📝 6. Git 状态检查..." -ForegroundColor Yellow
try {
    $gitStatus = git status --porcelain 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Git 仓库正常"
        
        $latestCommit = git log --oneline -1 2>$null
        Write-Host "最新提交: $latestCommit"
        
        $tags = git tag -l 2>$null
        if ($tags) {
            Write-Host "Git 标签: $($tags -join ', ')"
        } else {
            Write-Host "⚠️ 没有 Git 标签"
        }
    } else {
        Write-Host "❌ Git 不可用或不是 Git 仓库" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Git 检查失败: $($_.Exception.Message)" -ForegroundColor Red
}

# 7. 总结和建议
Write-Host "`n📊 发布状态总结" -ForegroundColor Cyan
Write-Host "=================" -ForegroundColor Cyan

$score = 0
$total = 5

# 计算分数
if (Test-Path "dist/index.esm.js") { $score++ }
if (Test-Path "dist/index.d.ts") { $score++ }
if (Test-Path "LICENSE") { $score++ }
if (Test-Path "CHANGELOG.md") { $score++ }
if ($publishSuccess) { $score++ }

Write-Host "发布就绪度: $score/$total"

if ($publishSuccess) {
    Write-Host "`n🎉 发布成功!" -ForegroundColor Green
    Write-Host "✅ 包已发布到 NPM"
    Write-Host "✅ 构建文件完整"
    Write-Host "✅ 文档齐全"
    
    Write-Host "`n🚀 下一步建议:" -ForegroundColor Yellow
    Write-Host "1. 创建 GitHub Release"
    Write-Host "2. 创建 Git 标签: git tag v$($packageJson.version)"
    Write-Host "3. 推送标签: git push origin v$($packageJson.version)"
    Write-Host "4. 更新项目文档"
    Write-Host "5. 通知团队成员"
    
} elseif ($score -ge 3) {
    Write-Host "`n⚠️ 发布部分完成" -ForegroundColor Yellow
    Write-Host "构建文件存在，但可能发布失败"
    
    Write-Host "`n💡 建议操作:" -ForegroundColor Yellow
    Write-Host "1. 运行: ./publish-with-yarn.bat"
    Write-Host "2. 或手动发布: yarn publish"
    Write-Host "3. 检查网络连接"
    Write-Host "4. 确认 NPM 登录状态"
    
} else {
    Write-Host "`n❌ 发布可能失败" -ForegroundColor Red
    Write-Host "需要重新构建和发布"
    
    Write-Host "`n🔧 修复步骤:" -ForegroundColor Yellow
    Write-Host "1. 运行: ./prepare-release.bat"
    Write-Host "2. 运行: ./publish-with-yarn.bat"
    Write-Host "3. 查看: PUBLISHING_GUIDE.md"
}

Write-Host "`n📚 相关文档:" -ForegroundColor Cyan
Write-Host "- PUBLISHING_GUIDE.md - 完整发布指南"
Write-Host "- QUICK_PUBLISH.md - 快速发布指南"
Write-Host "- README.md - 使用文档"

Write-Host "`nPress any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")