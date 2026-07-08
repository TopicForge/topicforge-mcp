import * as esbuild from 'esbuild';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'package.json'), 'utf8'));
const version = pkg.version;
const distDir = path.join(pkgRoot, 'dist');
const packDir = path.join(distDir, 'pack');
const tarballName = `topicforge-mcp-${version}.tgz`;
const publicMcpDir = path.resolve(pkgRoot, '../../apps/marketing/public/mcp');

fs.rmSync(packDir, { recursive: true, force: true });
fs.mkdirSync(packDir, { recursive: true });

await esbuild.build({
  entryPoints: [path.join(pkgRoot, 'src/index.ts')],
  bundle: true,
  platform: 'node',
  target: 'node22',
  outfile: path.join(packDir, 'standalone.cjs'),
  format: 'cjs',
  banner: { js: '#!/usr/bin/env node' },
  logLevel: 'info',
});

const publishFields = {
  mcpName: pkg.mcpName,
  homepage: pkg.homepage,
  repository: pkg.repository,
  bugs: pkg.bugs,
  keywords: pkg.keywords,
  engines: pkg.engines,
};

fs.writeFileSync(
  path.join(packDir, 'package.json'),
  JSON.stringify(
    {
      name: '@topicforge/mcp',
      version,
      description: pkg.description,
      license: pkg.license,
      type: 'commonjs',
      ...publishFields,
      bin: {
        'topicforge-mcp': './standalone.cjs',
      },
    },
    null,
    2,
  ),
);

fs.copyFileSync(
  path.join(pkgRoot, 'server.json'),
  path.join(packDir, 'server.json'),
);
for (const file of ['README.md', 'LICENSE']) {
  const src = path.join(pkgRoot, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(packDir, file));
  }
}

execSync('npm pack --pack-destination .', { cwd: packDir, stdio: 'inherit' });

const packed = path.join(packDir, tarballName);
if (!fs.existsSync(packed)) {
  throw new Error(`Expected npm pack output at ${packed}`);
}

fs.mkdirSync(publicMcpDir, { recursive: true });
fs.copyFileSync(packed, path.join(publicMcpDir, tarballName));

console.log(`Wrote ${path.join(publicMcpDir, tarballName)}`);
