// cd pancakes/src && npm i && npm run build  -> ../game.js   (uses ../../3d/src for shared model tools)
import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const here = path.dirname(fileURLToPath(import.meta.url)), lib = process.env.LIBS || path.join(here, 'node_modules'); const esbuild = createRequire(path.join(lib, 'x.js'))('esbuild');
await esbuild.build({ entryPoints: [path.join(here, 'main.js')], bundle: true, minify: true, format: 'iife', target: 'es2020', nodePaths: [lib], outfile: path.join(here, '../game.js'), legalComments: 'eof', loader: { '.bin': 'binary' }, alias: { postprocessing: path.join(here, 'nopost.js') } });
// a new address for every build, so phones never keep an old copy of the game
import fs from 'node:fs'; import { createHash } from 'node:crypto';
const page = path.join(here, '../index.html'), v = createHash('sha1').update(fs.readFileSync(path.join(here, '../game.js'))).digest('hex').slice(0, 8);
fs.writeFileSync(page, fs.readFileSync(page, 'utf8').replace(/'game\.js(\?v=\w+)?'/, `'game.js?v=${v}'`));
