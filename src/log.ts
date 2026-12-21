import * as fs from 'fs';
import * as path from 'path';

const startTime = new Date().toISOString().replace(/:/g, '-');
const logFile = path.join('runs', `run-${startTime}.log`);

export function logStep(step: number, agent: string, message: string): void {
  const timestamp = new Date().toISOString();
  const logLine = `${timestamp} | step ${step} | ${agent} | ${message}`;

  if (!fs.existsSync('runs')) {
    fs.mkdirSync('runs', { recursive: true });
  }

  fs.appendFileSync(logFile, logLine + '\n', 'utf8');
  console.log(logLine);
}
