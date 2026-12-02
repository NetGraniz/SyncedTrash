import { copyFileSync, existsSync } from 'node:fs';

if (existsSync('src/main.js')) {
  copyFileSync('src/main.js', 'main.js');
} else if (!existsSync('main.js')) {
  throw new Error('Neither src/main.js nor the prebuilt main.js is available.');
}
