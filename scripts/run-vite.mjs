import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve, join } from 'node:path';

// The macOS desktop app's signed Node cannot load ordinary native Rollup modules.
// Prefer its separately installed standard Node, when present; normal Node users
// keep their selected runtime. No global configuration or native binary is changed.
const standardNode = join(homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node');
const executable = process.platform === 'darwin' && process.execPath.includes('/ChatGPT.app/') && existsSync(standardNode)
  ? standardNode : process.execPath;
const child = spawn(executable, [resolve('node_modules/vite/bin/vite.js'), ...process.argv.slice(2)], { stdio: 'inherit' });
child.on('error', error => { console.error(error.message); process.exitCode = 1; });
child.on('exit', code => { process.exitCode = code ?? 1; });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
