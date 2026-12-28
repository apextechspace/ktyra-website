// Run after build-preview to prepare a noindex copy for a temporary directory.
import { readFileSync, writeFileSync, cpSync, readdirSync } from 'node:fs';
const base = process.argv[2];
if (!/^\/[a-z0-9-]+\/$/.test(base)) throw Error('Expected /preview-name/');
cpSync('dist', 'stage', { recursive:true });
for(const path of readdirSync('stage',{recursive:true}).filter(p=>p.endsWith('.html'))){
  const file='stage/'+path;
  writeFileSync(file, readFileSync(file,'utf8')
    .replace('<head>', '<head>\n  <meta name="robots" content="noindex,nofollow">')
    .replace(/((?:href|src|poster|content|data-src)=")\/(?!\/)/g, '$1'+base));
}
