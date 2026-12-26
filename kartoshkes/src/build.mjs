// cd kartoshkes/src && npm i && npm run build  -> ../game.js   (uses ../../3d/src for shared model tools)
import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const here = path.dirname(fileURLToPath(import.meta.url)), lib = process.env.LIBS || path.join(here, 'node_modules'); const esbuild = createRequire(path.join(lib, 'x.js'))('esbuild');
await esbuild.build({ entryPoints: [path.join(here, 'main.js')], bundle: true, minify: true, format: 'iife', target: 'es2020', nodePaths: [lib], outfile: path.join(here, '../game.js'), legalComments: 'eof' });
