// Builds the design system's library from the app's own components:
//   dist/index.js, dist/index.css, dist/index.d.ts (all gitignored)
// It never runs the app's build, which empties ../backend/frontend/dist.
// Run at the repo root: node .design-sync/lib/build.mjs
import { spawn } from 'node:child_process';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const dist = join(here, 'dist');
rmSync(dist, { recursive: true, force: true });

const types = new Promise((done, fail) => {
  const tsc = join(root, 'node_modules/typescript/bin/tsc');
  spawn(process.execPath, [tsc, '-p', join(here, 'tsconfig.json')], { stdio: 'inherit' })
    .on('exit', (code) => (code ? fail(new Error(`tsc exited with ${code}`)) : done()));
});

await Promise.all([
  types,
  build({
    root,
    configFile: false,
    publicDir: false,
    logLevel: 'warn',
    plugins: [react(), tailwindcss()],
    // The same package's own minified build: less than half the size of the default one.
    resolve: { alias: { 'lottie-web/build/player/lottie_light': 'lottie-web/build/player/lottie_light.min.js' } },
    define: { 'process.env.NODE_ENV': '"production"' },
    build: {
      outDir: dist,
      emptyOutDir: false,
      minify: false,
      lib: {
        entry: join(here, 'index.ts'),
        formats: ['es'],
        fileName: () => 'index.js',
        cssFileName: 'index',
      },
      rollupOptions: { external: [/^react($|\/)/, /^react-dom($|\/)/] },
    },
  }),
]);

// The entry's own exports, pointed at the emitted types.
const entry = readFileSync(join(here, 'index.ts'), 'utf8')
  .replace(/^import .*\n/gm, '')
  .replace(/^export \{ default as (\w+Url) \} from .*$/gm, 'export declare const $1: string;')
  .replaceAll("'../../src/", "'./types/src/");
writeFileSync(join(dist, 'index.d.ts'), entry);
console.log('built .design-sync/lib/dist');
