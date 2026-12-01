import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function loadEnv(file) {
  try {
    return Object.fromEntries(
      readFileSync(file, 'utf8')
        .split(/\r?\n/)
        .filter((line) => line && !line.startsWith('#') && line.includes('='))
        .map((line) => {
          const idx = line.indexOf('=');
          return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()];
        })
    );
  } catch {
    return {};
  }
}

// .env values apply locally; real environment variables (e.g. Vercel)
// take precedence so deployments can inject secrets without a .env file.
const fileEnv = loadEnv(join(root, '.env'));
const pick = (key, fallback) => process.env[key] ?? fileEnv[key] ?? fallback;
const env = {
  COUNTER_API_KEY: pick('COUNTER_API_KEY', ''),
  COUNTER_WORKSPACE: pick('COUNTER_WORKSPACE', 'portfolio-visits-1'),
  COUNTER_NAME: pick('COUNTER_NAME', 'shanushajahan'),
};
const outDir = join(root, 'src', 'environments');
mkdirSync(outDir, { recursive: true });

const content = `// AUTO-GENERATED from .env by scripts/sync-env.mjs — do not edit.
export const environment = {
  production: ${process.env.NODE_ENV === 'production'},
  counterApiKey: ${JSON.stringify(env.COUNTER_API_KEY ?? '')},
  counterWorkspace: ${JSON.stringify(env.COUNTER_WORKSPACE ?? 'portfolio-visits-1')},
  counterName: ${JSON.stringify(env.COUNTER_NAME ?? 'shanushajahan')},
};
`;

writeFileSync(join(outDir, 'environment.ts'), content);
console.log('src/environments/environment.ts generated from .env');
