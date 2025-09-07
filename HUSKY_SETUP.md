# 🪝 Husky Git Hooks Setup Guide

This project uses Husky v8 to automatically run code quality checks before commits.

## 🚀 Automatic Setup

The Husky hooks should be configured automatically when you install dependencies:

```bash
npm install  # This will automatically run 'husky install'
```

## 🔍 Manual Verification

If you want to verify that Husky is working correctly:

```bash
npm run verify-husky
```

## 🛠️ Manual Setup (if needed)

If automatic setup doesn't work, you can manually configure Husky:

```bash
npm run setup
```

Or step by step:

```bash
# Install dependencies
npm install

# Install husky hooks
npx husky install

# Verify installation
npm run verify-husky
```

## ✅ What Gets Checked

### Pre-commit Hook

- **TypeScript compilation check**: `npm run checkTs`
- **Code linting**: ESLint with auto-fix
- **Code formatting**: Prettier formatting

### Commit Message Hook

- **Conventional commits**: Validates commit message format
- **Examples of valid commits**:
  - `feat: add new user authentication`
  - `fix: resolve login validation issue`
  - `docs: update README with setup instructions`

## 🧪 Testing Hooks

To test if hooks are working, make a test commit:

```bash
git add .
git commit -m "test: verify husky hooks are working"
```

You should see:

1. TypeScript check running
2. Lint-staged processing files
3. Commit message validation

## 🚨 Troubleshooting

### Hooks not running?

1. Check if git hooks path is configured:

   ```bash
   git config core.hooksPath
   ```

   Should return: `.husky`

2. If not configured, run:

   ```bash
   npx husky install
   ```

3. Verify hook files exist:
   ```bash
   ls -la .husky/
   ```

### Permission issues (Linux/Mac)?

Make hook files executable:

```bash
chmod +x .husky/pre-commit
chmod +x .husky/commit-msg
```

## 📝 For New Team Members

When you clone this repository:

1. Run `npm install` (hooks will be configured automatically)
2. Run `npm run verify-husky` to confirm setup
3. Make a test commit to verify everything works

That's it! No manual configuration needed.

## 🔧 Customizing Hooks

Hook files are located in `.husky/` directory:

- `.husky/pre-commit` - Runs before commit
- `.husky/commit-msg` - Validates commit messages

To modify what runs, edit these files directly.
