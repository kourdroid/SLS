import { spawn } from 'child_process';
const child = spawn('npm', ['run', 'payload', 'migrate:create', '--', '--file', 'add_timeline_background'], { stdio: ['pipe', 'inherit', 'inherit'], shell: true });
const interval = setInterval(() => {
  child.stdin.write('\n');
}, 500);
child.on('close', (code) => {
  clearInterval(interval);
  process.exit(code);
});
