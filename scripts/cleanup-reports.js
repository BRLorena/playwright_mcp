#!/usr/bin/env node
// Simple cleanup script: keeps the N most recent playwright-report-backup-* directories
// Usage: node scripts/cleanup-reports.js [keepCount]

const fs = require('fs');
const path = require('path');

const keep = parseInt(process.argv[2], 10) || 3;
const cwd = process.cwd();

function isBackupName(name) {
  return name.startsWith('playwright-report-backup-');
}

const entries = fs.readdirSync(cwd, { withFileTypes: true })
  .filter(d => d.isDirectory() && isBackupName(d.name))
  .map(d => ({ name: d.name, time: fs.statSync(path.join(cwd, d.name)).mtime.getTime() }))
  .sort((a,b) => b.time - a.time);

if (entries.length <= keep) {
  console.log(`No cleanup needed. Found ${entries.length} backups, keeping ${keep}.`);
  process.exit(0);
}

const toRemove = entries.slice(keep);
for (const e of toRemove) {
  const p = path.join(cwd, e.name);
  console.log('Removing', p);
  try {
    fs.rmSync(p, { recursive: true, force: true });
  } catch (err) {
    console.error('Failed to remove', p, err);
  }
}
console.log('Cleanup done.');
