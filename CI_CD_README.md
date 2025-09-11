# 🚀 CI/CD Setup for Playwright POM Project

This document explains how to set up and use GitHub Actions CI/CD for your Playwright Page Object Model project.

## 📁 GitHub Actions Workflows

### 1. **playwright.yml** - Main Test Workflow
- **Triggers**: Push, PR, Manual
- **Browsers**: Chromium, Firefox, WebKit
- **Features**: Matrix testing, Artifact uploads
- **Duration**: ~60 minutes

### 2. **playwright-advanced.yml** - Advanced Workflow
- **Triggers**: Push, PR, Schedule (daily), Manual
- **Features**: Change detection, Sharding, Multiple test types
- **Duration**: ~60 minutes

### 3. **quick-test.yml** - Quick Feedback
- **Triggers**: Push to main, PR, Manual
- **Browsers**: Chromium only
- **Duration**: ~15 minutes

## 🎯 Workflow Features

### **Matrix Testing**
```yaml
strategy:
  matrix:
    browser: [chromium, firefox, webkit]
    shard: [1, 2] # Split tests for faster execution
```

### **Change Detection**
- Only runs tests when relevant files change
- Separate workflows for simple vs full tests
- Optimized for faster feedback

### **Artifact Management**
- Test reports uploaded after each run
- Screenshots preserved for debugging
- Configurable retention periods

## 🚀 How to Use

### **1. Push to Repository**
```bash
git add .
git commit -m "Add new test"
git push origin main
```
- Automatically triggers `quick-test.yml`
- Runs simple POM tests on Chromium

### **2. Create Pull Request**
```bash
git checkout -b feature/new-test
git add .
git commit -m "Add new feature test"
git push origin feature/new-test
# Create PR on GitHub
```
- Triggers full test suite
- Runs on all browsers
- Generates test reports

### **3. Manual Trigger**
1. Go to **Actions** tab in GitHub
2. Select **Playwright Tests - Advanced**
3. Click **Run workflow**
4. Choose test type:
   - `all` - Run all tests
   - `simple` - Run simple POM tests only
   - `headed` - Run with visible browser
   - `specific` - Run specific test file

### **4. Scheduled Runs**
- Daily at 2 AM UTC
- Runs full test suite
- Good for catching regressions

## 📊 Test Reports

### **Accessing Reports**
1. Go to **Actions** tab
2. Click on any workflow run
3. Scroll down to **Artifacts**
4. Download the report zip file
5. Extract and open `index.html`

### **Report Contents**
- Test execution summary
- Screenshots of failures
- Video recordings (if enabled)
- Performance metrics
- Browser-specific results

## 🔧 Configuration

### **Environment Variables**
```yaml
env:
  PLAYWRIGHT_BROWSERS_PATH: 0  # Use system browsers
  NODE_VERSION: 18             # Node.js version
  TIMEOUT_MINUTES: 60          # Test timeout
```

### **Matrix Configuration**
```yaml
strategy:
  matrix:
    browser: [chromium, firefox, webkit]
    shard: [1, 2]  # Split tests across 2 shards
  fail-fast: false  # Don't stop on first failure
```

### **Artifact Retention**
```yaml
retention-days: 30  # Keep reports for 30 days
```

## 🐛 Debugging Failed Tests

### **1. Check Workflow Logs**
- Go to Actions tab
- Click on failed workflow
- Check step logs for errors

### **2. Download Artifacts**
- Download test reports
- Check screenshots of failures
- Review video recordings

### **3. Local Testing**
```bash
# Run the same test locally
npm run test:simple

# Run with specific browser
npx playwright test --project=chromium

# Run in headed mode
npm run test:simple-headed
```

### **4. Common Issues**
- **Timeout**: Increase timeout in workflow
- **Browser not found**: Check browser installation
- **Permission denied**: Check file permissions
- **Network issues**: Check internet connectivity

## 📈 Performance Optimization

### **1. Sharding**
```yaml
# Split tests across multiple shards
npx playwright test --shard=1/2
npx playwright test --shard=2/2
```

### **2. Caching**
```yaml
- uses: actions/setup-node@v4
  with:
    cache: 'npm'  # Cache npm dependencies
```

### **3. Parallel Execution**
```yaml
strategy:
  matrix:
    browser: [chromium, firefox, webkit]
  # Each browser runs in parallel
```

### **4. Change Detection**
```yaml
# Only run tests when relevant files change
- uses: dorny/paths-filter@v2
  with:
    filters: |
      tests:
        - 'tests/**'
        - 'pages/**'
        - 'utils/**'
```

## 🔔 Notifications

### **Success Notifications**
- Green checkmark in PR
- Email notification (if configured)
- Status badge in README

### **Failure Notifications**
- Red X in PR
- Email notification (if configured)
- Slack/Discord webhook (if configured)

### **Status Badge**
Add this to your README:
```markdown
![CI](https://github.com/thawaniritk/playwright-pom-project/workflows/Playwright%20Tests/badge.svg)
```

## 🛠️ Customization

### **Add New Test Types**
```yaml
- name: Run Custom Tests
  run: npm run test:custom
```

### **Add New Browsers**
```yaml
strategy:
  matrix:
    browser: [chromium, firefox, webkit, chrome]
```

### **Add Slack Notifications**
```yaml
- name: Notify Slack
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

## 📚 Best Practices

### **1. Test Organization**
- Keep tests focused and fast
- Use descriptive test names
- Group related tests together

### **2. CI/CD Optimization**
- Use change detection
- Implement sharding for large test suites
- Cache dependencies and browsers

### **3. Error Handling**
- Add proper error messages
- Include screenshots on failure
- Use retry mechanisms for flaky tests

### **4. Security**
- Use secrets for sensitive data
- Don't commit API keys
- Use environment variables

## 🎉 Getting Started

1. **Push your code** to GitHub
2. **Check Actions tab** for running workflows
3. **Review test results** in the reports
4. **Fix any failures** and push again
5. **Monitor performance** and optimize as needed

---

**Happy Testing! 🚀**

Your Playwright POM project is now ready for CI/CD with GitHub Actions!
