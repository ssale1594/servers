Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Telegram MCP Server - Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Install dependencies
Write-Host "`n[1/3] تثبيت المكتبات..." -ForegroundColor Yellow
npm install --silent
Write-Host "[OK] تم تثبيت المكتبات" -ForegroundColor Green

# Build
Write-Host "`n[2/3] بناء السيرفر..." -ForegroundColor Yellow
npm run build
Write-Host "[OK] تم البناء" -ForegroundColor Green

# Configure Claude Desktop
Write-Host "`n[3/3] إعداد Claude Desktop..." -ForegroundColor Yellow
$configDir = "$env:APPDATA\Claude"
$configFile = "$configDir\claude_desktop_config.json"
$serverPath = "$env:USERPROFILE\servers\src\telegram\dist\index.js" -replace '\\', '\\'

New-Item -ItemType Directory -Force -Path $configDir | Out-Null

@"
{
  "mcpServers": {
    "telegram": {
      "command": "node",
      "args": ["$serverPath"],
      "env": {
        "TELEGRAM_BOT_TOKEN": "112384317:AAE03V4ESbjsWDbV1-q5VJed7W5Oio7ras0"
      }
    }
  }
}
"@ | Out-File -FilePath $configFile -Encoding UTF8

Write-Host "[OK] تم إعداد Claude Desktop" -ForegroundColor Green

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "   اكتمل الإعداد بنجاح!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "`nالخطوة الأخيرة: أغلق Claude Desktop وافتحه مرة ثانية" -ForegroundColor Yellow
