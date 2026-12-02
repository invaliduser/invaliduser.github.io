import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {compileString} from 'squint-cljs';
const [input, output] = process.argv.slice(2);
const blocks = JSON.parse(fs.readFileSync(input, 'utf8'));
let source = '(def root nil)\n';
const locations = [];
for (const block of blocks) {
  source += `(js* ${JSON.stringify(`{ const root = document.getElementById("${block.id}");`)})\n`;
  const start = source.split('\n').length;
  source += block.code + '\n(js* "}")\n';
  locations.push({...block, start, end: source.split('\n').length});
}
try {
  let js = compileString(source).replace(/(['"])squint-cljs\//g, '$1/assets/squint/');
  // Squint emits require imports where they occur. ES imports belong at module scope.
  const imports = [];
  js = js.replace(/^import [^\n]*;\n/gm, line => { imports.push(line); return ''; });
  js = [...new Set(imports)].join('') + js;
  // Bare npm imports require bundling, which this tool deliberately doesn't do.
  for (const match of js.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
    if (!/^(\/|\.|https?:)/.test(match[1]))
      throw Error(`Use a browser URL for imports, not ${match[1]}`);
  }
  fs.writeFileSync(output, js);
  execFileSync(process.execPath, ['--check', output], {stdio: 'pipe'});
} catch (e) {
  const line = e.data?.line ?? e.lineNumber ?? Number(/at \[(\d+),/.exec(e.message)?.[1] ?? /line (\d+)/.exec(e.message)?.[1]);
  const block = locations.find(b => line >= b.start && line < b.end);
  console.error(block ? `${block.file}:${block.line + line - block.start}: cljs :runtime\n${e.message}` : `${blocks.map(b => `${b.file}:${b.line}: cljs :runtime`).join("\n")}\n${e.message}`);
  process.exit(1);
}
