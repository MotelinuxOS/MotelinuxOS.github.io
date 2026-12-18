import matrix from './src/sections/matrix.mjs';
import {readFileSync, writeFileSync, accessSync} from 'node:fs';
import {createHash} from 'node:crypto';
import walls from './src/sections/walls.mjs';
import design,{version} from './src/sections/design.mjs';

const read = path => readFileSync(path,'utf8');
const section = name => read('src/sections/'+name+'.html');
const root='downloads/'+version+'/';
for(const line of read(root+'SHA256SUMS').trim().split('\n')){
  const [digest,file]=line.split(/\s+/);
  if(createHash('sha256').update(readFileSync(root+file)).digest('hex')!==digest)
    throw Error('Bad checksum: '+file);
}
function render(file,body,isDesign=false){
  let head=section('head'),header=section('header');
  if(isDesign){
    head=head.replace(/<title>.*?<\/title>/,'<title>Mote Design — 设计资源下载</title>')
      .replace(/<meta name="description".*?>/,'<meta name="description" content="下载 Mote Crystal 光标、字体、图标和 4K 壁纸。">')
      .replace('<body>','<body data-title="Mote Design — Downloads">');
    header=header.replaceAll('href="#','href="index.html#').replace('href="design.html"','aria-current="page" href="#home"');
  }
  const css=read('site.css')+(isDesign?read('src/design.css'):'');
  const page=[head,...body,section('footer')].join('\n')
    .replace('<!-- header -->',()=>header)
    .replace('<!-- matrix -->',()=>matrix)
    .replace('<!-- styles -->',()=>'<style>\n'+css+'</style>')
    .replace('<!-- scripts -->',()=>'<script>\n'+read('site.js')+'</script>');
  for(const [,path] of page.matchAll(/(?:href|src)="(?!https:|#)([^"]+)"/g)){
    if(!path.includes('.html'))accessSync(path);
  }
  for(const [,path] of css.matchAll(/url\(([^)]+)\)/g))accessSync(path);
  writeFileSync(file,page);
}
render('index.html',[section('hero'),section('terminal'),section('desktop'),walls,section('progress'),section('faq')]);
render('design.html',[design,walls],true);
