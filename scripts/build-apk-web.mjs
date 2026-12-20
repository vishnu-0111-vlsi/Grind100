import { cpSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'fs';
import { execSync } from 'child_process';

execSync('npx vite build', { stdio: 'inherit' });

if (existsSync('apk-index.html')) {
  writeFileSync('dist/index.html', readFileSync('apk-index.html'));
}
mkdirSync('dist/shared', { recursive: true });
cpSync('shared/app.js', 'dist/shared/app.js');
cpSync('shared/nav.js', 'dist/shared/nav.js');
console.log('APK web bundle ready');
