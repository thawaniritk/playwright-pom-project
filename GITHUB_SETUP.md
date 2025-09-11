# 🐙 GitHub Repository Setup Guide

This guide will help you set up your Playwright POM project on GitHub with CI/CD.

## 📋 Prerequisites

- GitHub account
- Git installed locally
- Your Playwright project ready

## 🚀 Step-by-Step Setup

### **1. Create GitHub Repository**

1. Go to [GitHub.com](https://github.com)
2. Click **"New repository"** (green button)
3. Fill in repository details:
   - **Repository name**: `playwright-pom-project`
   - **Description**: `Playwright Page Object Model with CI/CD`
   - **Visibility**: Public or Private
   - **Initialize**: Don't check any boxes (we'll push existing code)

### **2. Initialize Local Repository**

```bash
# Navigate to your project directory
cd C:\Users\Unity_0074\Desktop\playwright

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Playwright POM project with CI/CD"

# Add remote origin
git remote add origin https://github.com/thawaniritk/playwright-pom-project.git

# Push to GitHub
git push -u origin main
```

### **3. Verify GitHub Actions**

1. Go to your repository on GitHub
2. Click **"Actions"** tab
3. You should see the workflows:
   - **Playwright Tests** (main workflow)
   - **Playwright Tests - Advanced** (advanced workflow)
   - **Quick Test** (quick feedback)

### **4. Test CI/CD**

```bash
# Make a small change
echo "# Test CI/CD" >> README.md

# Commit and push
git add README.md
git commit -m "Test CI/CD pipeline"
git push origin main
```

## 🔧 Repository Configuration

### **Branch Protection Rules**

1. Go to **Settings** → **Branches**
2. Click **"Add rule"**
3. Configure:
   - **Branch name pattern**: `main`
   - ✅ **Require a pull request before merging**
   - ✅ **Require status checks to pass before merging**
   - ✅ **Require branches to be up to date before merging**
   - Select **"Playwright Tests"** workflow

### **Secrets (if needed)**

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **"New repository secret"**
3. Add any secrets your tests might need:
   - `TEST_USERNAME`
   - `TEST_PASSWORD`
   - `API_KEY`

## 📊 Monitoring CI/CD

### **1. Workflow Status**

- **Green checkmark** ✅ = All tests passed
- **Red X** ❌ = Tests failed
- **Yellow circle** ⏳ = Tests running
- **Gray circle** ⚪ = Tests skipped

### **2. Test Reports**

1. Click on any workflow run
2. Scroll down to **"Artifacts"**
3. Download the report zip file
4. Extract and open `index.html` in browser

### **3. Notifications**

- **Email**: GitHub will send notifications
- **Web**: Check Actions tab regularly
- **Mobile**: Use GitHub mobile app

## 🎯 Workflow Triggers

### **Automatic Triggers**

| Event | Workflow | Description |
|-------|----------|-------------|
| Push to `main` | Quick Test | Fast feedback |
| Push to `main` | Playwright Tests | Full test suite |
| Pull Request | Playwright Tests | Full test suite |
| Daily 2 AM UTC | Advanced Tests | Regression testing |

### **Manual Triggers**

1. Go to **Actions** tab
2. Select **"Playwright Tests - Advanced"**
3. Click **"Run workflow"**
4. Choose test type:
   - `all` - All tests
   - `simple` - Simple POM tests
   - `headed` - Visible browser
   - `specific` - Specific test file

## 🔍 Troubleshooting

### **Common Issues**

#### **1. Workflow Not Running**
```bash
# Check if .github/workflows/ directory exists
ls -la .github/workflows/

# Verify YAML syntax
# Use online YAML validator
```

#### **2. Tests Failing**
```bash
# Run tests locally first
npm run test:simple

# Check for syntax errors
npm run test:debug
```

#### **3. Permission Issues**
```bash
# Check file permissions
git ls-files --stage

# Fix permissions
git update-index --chmod=+x script.sh
```

### **Debug Steps**

1. **Check workflow logs**
   - Go to Actions tab
   - Click on failed workflow
   - Check step logs

2. **Test locally**
   ```bash
   # Install dependencies
   npm ci
   
   # Install browsers
   npm run install:browsers-deps
   
   # Run tests
   npm run test:simple
   ```

3. **Check environment**
   ```bash
   # Check Node version
   node --version
   
   # Check npm version
   npm --version
   
   # Check Playwright version
   npx playwright --version
   ```

## 📈 Performance Tips

### **1. Optimize Test Speed**
- Use `test.describe.parallel()` for parallel tests
- Implement test sharding
- Use change detection

### **2. Reduce Resource Usage**
- Use headless mode in CI
- Cache dependencies
- Use smaller test matrices

### **3. Improve Reliability**
- Add retry mechanisms
- Use stable selectors
- Implement proper waits

## 🎉 Success Checklist

- [ ] Repository created on GitHub
- [ ] Code pushed to GitHub
- [ ] GitHub Actions workflows visible
- [ ] First workflow run successful
- [ ] Test reports accessible
- [ ] Branch protection rules set
- [ ] Notifications working
- [ ] Team members have access

## 📚 Next Steps

1. **Add more tests** to your POM structure
2. **Customize workflows** for your needs
3. **Set up notifications** (Slack, Discord, etc.)
4. **Add performance monitoring**
5. **Implement test data management**
6. **Add security scanning**

---

**Your Playwright POM project is now ready for CI/CD! 🚀**

Happy testing and continuous integration!
