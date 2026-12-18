import {readFileSync, writeFileSync, accessSync} from 'node:fs';
import walls from './src/sections/walls.mjs';

const section = name => readFileSync('src/sections/'+name+'.html','utf8');
const page = [
  section('head'), section('hero'), section('terminal'),
  section('desktop'), walls, section('progress'), section('faq'), section('footer')
].join('\n')
  // Ship markup, styles and behavior as a single cache entry on Pages.
  .replace('<!-- styles -->', () => '<style>\n'+readFileSync('site.css','utf8')+'</style>')
  .replace('<!-- scripts -->', () => '<script>\n'+readFileSync('site.js','utf8')+'</script>');
for(const [,path] of page.matchAll(/(?:href|src)="(?!https:|#)([^"]+)"/g)) accessSync(path);
writeFileSync('index.html',page);
