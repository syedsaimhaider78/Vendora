import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { env } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read package.json once at module load — its contents don't change at runtime,
// so re-reading on every request would just burn syscalls.
const pkg = JSON.parse(
  readFileSync(path.resolve(__dirname, '../../package.json'), 'utf8'),
);

export const getVersion = (_req, res) => {
  res.json({
    success: true,
    data: {
      name: pkg.name,
      version: pkg.version,
      node: process.version,
      env: env.nodeEnv,
      // Set by CI at build time so deploys can be traced back to a commit.
      commit: process.env.GIT_COMMIT || 'unknown',
    },
  });
};
