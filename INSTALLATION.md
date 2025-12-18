# 📦 Installation Guide

Complete installation instructions for the UI Testing POC.

## 🔧 Prerequisites

Before you begin, ensure you have:

- **Node.js** v18 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for version control)
- **VS Code** (recommended IDE)

### Verify Prerequisites

```bash
node --version    # Should be v18.0.0 or higher
npm --version     # Should be 9.0.0 or higher
```

## 🚀 Quick Installation

### Step 1: Navigate to Project Directory

```bash
cd UI_POC
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- ✅ `@playwright/test` - Testing framework
- ✅ `typescript` - TypeScript compiler
- ✅ `@types/node` - Node.js type definitions

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

This downloads the browsers (Chromium, Firefox, WebKit) needed for testing.

**Total download size: ~400MB**

### Step 4: Verify Installation

```bash
npm test
```

You should see tests running! 🎉

## 📋 Detailed Installation

### Option 1: Install All Browsers (Recommended)

```bash
npx playwright install
```

Installs: Chromium, Firefox, and WebKit

### Option 2: Install Specific Browsers

```bash
# Only Chromium (Chrome/Edge)
npx playwright install chromium

# Only Firefox
npx playwright install firefox

# Only WebKit (Safari)
npx playwright install webkit
```

### Option 3: Install with System Dependencies

On Linux, you may need system dependencies:

```bash
npx playwright install --with-deps
```

## 🪟 Windows Installation

### Using PowerShell or Command Prompt

```cmd
cd UI_POC
npm install
npx playwright install
npm test
```

### Common Windows Issues

**Issue**: Long path errors
**Solution**: Enable long paths in Windows:
```cmd
reg add HKLM\SYSTEM\CurrentControlSet\Control\FileSystem /v LongPathsEnabled /t REG_DWORD /d 1
```

**Issue**: Execution policy errors
**Solution**: Run PowerShell as Administrator:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## 🍎 macOS Installation

### Using Terminal

```bash
cd UI_POC
npm install
npx playwright install
npm test
```

### Using Homebrew (Optional)

```bash
# Install Node.js via Homebrew if not installed
brew install node

# Then follow standard installation
npm install
npx playwright install
```

## 🐧 Linux Installation

### Ubuntu/Debian

```bash
# Install Node.js if needed
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install project dependencies
cd UI_POC
npm install
npx playwright install --with-deps
npm test
```

### Fedora/RHEL

```bash
# Install Node.js if needed
sudo dnf install nodejs

# Install project dependencies
cd UI_POC
npm install
npx playwright install --with-deps
npm test
```

## 🔍 Verify Installation

Run these commands to ensure everything is set up correctly:

```bash
# 1. Check Node.js version
node --version

# 2. Check npm version
npm --version

# 3. Check Playwright installation
npx playwright --version

# 4. Run tests
npm test

# 5. View test report
npm run report
```

## 📦 What Gets Installed

### NPM Packages
```
node_modules/
├── @playwright/test
├── typescript
└── @types/node
```

### Playwright Browsers
```
~/.cache/ms-playwright/  (Linux/macOS)
%USERPROFILE%\AppData\Local\ms-playwright\  (Windows)
├── chromium-*/
├── firefox-*/
└── webkit-*/
```

## 🎯 Post-Installation

### 1. Configure VS Code (Optional)

Install recommended extensions:
- Playwright Test for VS Code
- TypeScript and JavaScript Language Features

### 2. Set Up Environment Variables (Optional)

Create a `.env` file in the project root (copy from `.env.example` if available):

```env
BASE_URL=http://localhost:3000
HEADLESS=true
```

### 3. Run Your First Test

```bash
# Interactive UI mode (recommended for beginners)
npm run test:ui

# Watch tests in browser
npm run test:headed

# Debug mode
npm run test:debug
```

## 🔧 Troubleshooting

### "Cannot find module '@playwright/test'"

**Solution**:
```bash
npm install
```

### "Executable doesn't exist at..."

**Solution**: Install browsers
```bash
npx playwright install
```

### Tests are failing

**Solution**: Check internet connection and try:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npx playwright install
```

### Port already in use

**Solution**: The example tests use external sites, so this shouldn't happen. If testing locally:
```bash
# Kill process on port 3000 (example)
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Slow tests

**Solution**: Run fewer workers:
```bash
npx playwright test --workers=1
```

### Network timeouts

**Solution**: Increase timeout in `playwright.config.ts`:
```typescript
use: {
  actionTimeout: 60000,
  navigationTimeout: 60000,
}
```

## 🔄 Update Installation

### Update Dependencies

```bash
npm update
```

### Update Playwright

```bash
npm install @playwright/test@latest
npx playwright install
```

### Check for Updates

```bash
npm outdated
```

## 🗑️ Uninstall

### Remove Dependencies

```bash
rm -rf node_modules package-lock.json
```

### Remove Playwright Browsers

```bash
# Windows
rd /s /q "%USERPROFILE%\AppData\Local\ms-playwright"

# macOS/Linux
rm -rf ~/.cache/ms-playwright
```

## 💻 IDE Setup

### Visual Studio Code

1. Install extensions:
   - Playwright Test for VSCode
   - TypeScript Vue Plugin

2. Open Command Palette (Ctrl+Shift+P / Cmd+Shift+P)
3. Type: "Playwright: Install Playwright"
4. Select browsers to install

### WebStorm/IntelliJ IDEA

1. Open Settings → Plugins
2. Search for "Playwright"
3. Install and restart IDE
4. Configure test runner in Run Configurations

## 🎓 Next Steps

After installation:

1. ✅ Read `QUICK_START.md`
2. ✅ Run `npm run test:ui` to explore tests
3. ✅ Study example test files
4. ✅ Try `npm run codegen` to record a test
5. ✅ Read `README.md` for comprehensive guide

## 📞 Get Help

- Check `TROUBLESHOOTING.md` (if exists)
- Visit [Playwright Documentation](https://playwright.dev)
- Check [GitHub Issues](https://github.com/microsoft/playwright/issues)
- Read `CHEAT_SHEET.md` for common commands

## ✅ Installation Checklist

- [ ] Node.js v18+ installed
- [ ] Project dependencies installed (`npm install`)
- [ ] Playwright browsers installed (`npx playwright install`)
- [ ] Tests run successfully (`npm test`)
- [ ] Can view test report (`npm run report`)
- [ ] Read `QUICK_START.md`

---

**Installation complete! You're ready to start testing! 🎉**

