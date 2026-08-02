@echo off
chcp 65001 >nul
echo ========================================
echo    Telegram MCP Server - Setup
echo ========================================
echo.

:: Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js غير مثبت!
    echo حمله من: https://nodejs.org
    pause
    exit /b 1
)
echo [OK] Node.js موجود

:: Check Git
git --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Git غير مثبت!
    echo حمله من: https://git-scm.com
    pause
    exit /b 1
)
echo [OK] Git موجود

echo.
echo [1/4] تحميل الكود...
cd %USERPROFILE%
if exist "servers" (
    echo المجلد موجود مسبقاً، تحديث...
    cd servers
    git fetch origin
) else (
    git clone https://github.com/ssale1594/servers.git
    cd servers
)
git checkout claude/telegram-integration-d4uyhq
echo [OK] تم تحميل الكود

echo.
echo [2/4] تثبيت المكتبات...
cd src\telegram
call npm install --silent
echo [OK] تم تثبيت المكتبات

echo.
echo [3/4] بناء السيرفر...
call npm run build
echo [OK] تم البناء

echo.
echo [4/4] إعداد Claude Desktop...
set CONFIG_DIR=%APPDATA%\Claude
set CONFIG_FILE=%CONFIG_DIR%\claude_desktop_config.json
set SERVER_PATH=%USERPROFILE%\servers\src\telegram\dist\index.js
set BOT_TOKEN=112384317:AAE03V4ESbjsWDbV1-q5VJed7W5Oio7ras0

if not exist "%CONFIG_DIR%" mkdir "%CONFIG_DIR%"

(
echo {
echo   "mcpServers": {
echo     "telegram": {
echo       "command": "node",
echo       "args": ["%SERVER_PATH:\=\\%"],
echo       "env": {
echo         "TELEGRAM_BOT_TOKEN": "%BOT_TOKEN%"
echo       }
echo     }
echo   }
echo }
) > "%CONFIG_FILE%"

echo [OK] تم إعداد Claude Desktop

echo.
echo ========================================
echo    اكتمل الإعداد بنجاح!
echo ========================================
echo.
echo الخطوة الأخيرة:
echo   افتح Claude Desktop واغلقه وافتحه مرة ثانية
echo.
pause
