# 🏗️ Playwright POM Project with CI/CD

[![CI](https://github.com/thawaniritk/playwright-pom-project/workflows/Playwright%20Tests/badge.svg)](https://github.com/thawaniritk/playwright-pom-project/actions)

A clean, simple Page Object Model (POM) structure for Playwright tests with automated CI/CD testing.

## 📁 Project Structure

```
playwright/
├── .github/workflows/          # GitHub Actions CI/CD
│   └── playwright.yml          # Main CI/CD workflow (all-in-one)
├── locators/                   # Centralized locator management
│   └── CommonLocators.js       # Common selectors
├── pages/                      # Page Object classes
│   └── SimplePage.js           # Simple page object
├── utils/                      # Utility functions
│   └── CommonUtils.js          # Common utilities
├── tests/                      # Test files
│   ├── simple-pom-test.spec.js # Main POM test
│   └── example.spec.js         # Basic Playwright example
├── tests-examples/             # Playwright example tests
│   └── demo-todo-app.spec.js  # TodoMVC example
├── screenshots/                # Test screenshots
└── playwright.config.js        # Playwright configuration
```

## 🚀 Quick Start

### **Run Tests Locally**
```bash
# Install dependencies
npm install

# Install Playwright browsers
npm run install:browsers-deps

# Run simple POM tests
npm run test:simple

# Run with visible browser
npm run test:simple-headed

# Run all tests
npm test
```

### **CI/CD Commands**
```bash
# Run tests for CI
npm run test:ci

# Run specific browser tests
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

## 🎯 Available Test Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:simple` | Run simple POM tests (headless) |
| `npm run test:simple-headed` | Run simple POM tests (visible browser) |
| `npm run test:ci` | Run tests for CI with HTML reporter |
| `npm run test:chromium` | Run tests on Chromium only |
| `npm run test:firefox` | Run tests on Firefox only |
| `npm run test:webkit` | Run tests on WebKit only |
| `npm run test:ui` | Open Playwright UI |
| `npm run test:debug` | Run tests in debug mode |

## 🔄 CI/CD Workflow

### **Single All-in-One Workflow** (`.github/workflows/playwright.yml`)
- **Triggers**: Push, PR, Manual
- **Browsers**: Chromium, Firefox, WebKit (parallel testing)
- **Features**: 
  - Automatic testing on all browsers
  - Manual trigger with options (all/simple/headed)
  - Test reports and screenshots
  - Artifact uploads

## 📊 Test Reports

- **HTML Reports**: Available in GitHub Actions artifacts
- **Screenshots**: Captured on test failures
- **Video**: Recorded for debugging (if enabled)
- **Performance**: Metrics and timing information

## 🎯 Key Features

- ✅ **Clean POM Structure** - Easy to maintain and extend
- ✅ **Centralized Locators** - All selectors in one place
- ✅ **Reusable Utils** - Common functions shared across tests
- ✅ **CI/CD Ready** - GitHub Actions workflows included
- ✅ **Multi-Browser** - Chromium, Firefox, WebKit support
- ✅ **Parallel Testing** - Fast test execution
- ✅ **Artifact Management** - Test reports and screenshots

## 📚 Documentation

- [CI/CD Guide](CI_CD_GUIDE.md) - Simple explanation of how CI/CD works
- [Playwright Documentation](https://playwright.dev/) - Official Playwright docs
- [GitHub Actions Documentation](https://docs.github.com/en/actions) - GitHub CI/CD docs

## 🔧 Customization

### **Add New Tests**
```javascript
// In tests/simple-pom-test.spec.js
test('My new test', async ({ page }) => {
  const simplePage = new SimplePage(page);
  await simplePage.navigateTo('https://example.com');
  // Your test logic here
});
```

### **Add New Page Objects**
```javascript
// In pages/NewPage.js
const CommonLocators = require('../locators/CommonLocators');
const CommonUtils = require('../utils/CommonUtils');

class NewPage {
  constructor(page) {
    this.page = page;
    this.locators = CommonLocators;
    this.utils = CommonUtils;
  }
  
  // Your page methods here
}
```

### **Add New Locators**
```javascript
// In locators/CommonLocators.js
class CommonLocators {
  static newSection = {
    button: '.new-button',
    input: '.new-input'
  };
}
```

## 🐛 Troubleshooting

### **Local Testing Issues**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run install:browsers-deps
```

### **CI/CD Issues**
1. Check GitHub Actions logs
2. Verify workflow YAML syntax
3. Test locally first
4. Check file permissions

### **Test Failures**
1. Run tests in headed mode: `npm run test:simple-headed`
2. Check screenshots in `screenshots/` folder
3. Use debug mode: `npm run test:debug`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run tests locally
6. Create a pull request

## 📄 License

This project is licensed under the ISC License.

---

**Happy Testing! 🚀**

Built with ❤️ using Playwright and GitHub Actions
