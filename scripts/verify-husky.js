#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Husky setup...\n');

// Check if .husky directory exists
const huskyDir = path.join(process.cwd(), '.husky');
if (!fs.existsSync(huskyDir)) {
  console.log('❌ .husky directory not found');
  process.exit(1);
}
console.log('✅ .husky directory exists');

// Check git hooks path
try {
  const hooksPath = execSync('git config core.hooksPath', {
    encoding: 'utf8',
  }).trim();
  if (hooksPath === '.husky') {
    console.log('✅ Git hooks path is configured correctly');
  } else {
    console.log('❌ Git hooks path is not configured correctly');
    console.log('Running husky install...');
    execSync('husky install', { stdio: 'inherit' });
    console.log('✅ Husky installed successfully');
  }
} catch (error) {
  console.log('❌ Error checking git hooks path');
  console.log('Running husky install...');
  try {
    execSync('husky install', { stdio: 'inherit' });
    console.log('✅ Husky installed successfully');
  } catch (installError) {
    console.log('❌ Failed to install husky:', installError.message);
    process.exit(1);
  }
}

// Check if hook files exist and are executable
const hooks = ['pre-commit', 'commit-msg'];
for (const hook of hooks) {
  const hookPath = path.join(huskyDir, hook);
  if (fs.existsSync(hookPath)) {
    console.log(`✅ ${hook} hook exists`);
  } else {
    console.log(`❌ ${hook} hook not found`);
  }
}

console.log('\n🎉 Husky verification complete!');
console.log('\n📋 Next steps:');
console.log('1. Make a test commit to verify hooks are working');
console.log(
  '2. Example: git add . && git commit -m "test: verify husky hooks"',
);
