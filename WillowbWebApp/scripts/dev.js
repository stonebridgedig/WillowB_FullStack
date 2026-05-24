#!/usr/bin/env node
const { spawn } = require('child_process');
const http = require('http');
const { exec } = require('child_process');

// Start next dev
const nextBin =
  process.platform === 'win32'
    ? 'node_modules\\.bin\\next.cmd'
    : 'node_modules/.bin/next';
const next = spawn(nextBin, ['dev'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

next.on('exit', (code) => process.exit(code ?? 0));
process.on('SIGINT', () => next.kill('SIGINT'));

// Poll until server is ready, then open browser
let opened = false;
function tryOpen() {
  if (opened) return;
  http
    .get('http://localhost:3000', () => {
      if (opened) return;
      opened = true;
      const cmd =
        process.platform === 'win32'
          ? 'start http://localhost:3000'
          : process.platform === 'darwin'
          ? 'open http://localhost:3000'
          : 'xdg-open http://localhost:3000';
      exec(cmd);
    })
    .on('error', () => setTimeout(tryOpen, 1000));
}

// Wait a couple of seconds before first attempt
setTimeout(tryOpen, 2000);
