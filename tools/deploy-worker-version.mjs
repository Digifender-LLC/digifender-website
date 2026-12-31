import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const config = process.argv[2] ?? 'wrangler.jsonc';
const directory = mkdtempSync(join(tmpdir(), 'digifender-worker-version-'));
const output = join(directory, 'output.jsonl');

function wrangler(args) {
  const result = spawnSync('pnpm', ['exec', 'wrangler', ...args], {
    env: { ...process.env, WRANGLER_OUTPUT_FILE_PATH: output },
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error('Wrangler exited with status ' + result.status);
}

try {
  if (process.argv.includes('--dry-run')) {
    wrangler(['versions', 'upload', '--config', config, '--dry-run']);
  } else {
    wrangler(['versions', 'upload', '--config', config]);
    const records = readFileSync(output, 'utf8').trim().split('\n').map(JSON.parse);
    const uploaded = records.filter(record => record.type === 'version-upload');
    if (uploaded.length !== 1 || !/^[0-9a-f-]{36}$/.test(uploaded[0].version_id)) {
      throw new Error('Expected exactly one uploaded Worker version');
    }
    wrangler(['versions', 'deploy', uploaded[0].version_id + '@100%', '--yes', '--config', config]);
  }
} finally {
  rmSync(directory, { recursive: true, force: true });
}
