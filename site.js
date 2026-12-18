const variants=["   ▄████████▄\n  ██▀▀████▀▀██\n▄███   ▀▀   ███▄\n▀███  ▄  ▄  ███▀\n  ██▄▄████▄▄██\n   ▀████████▀", "       .################.\n      ####################\n    .######################.\n   .###     ^######^     ###.\n  #####       ^##^       #####\n.######                  ######.\n^######    #.      .#    ######^\n  #####    ###.  .###    #####\n   ^###    ##########    ###^\n    ^######################^\n      ####################\n       ^################^"];
const $ = id => document.getElementById(id);
const menu = $('menu');
function toggleMenu(show) {
  menu.setAttribute('aria-expanded',String(show));
  $('nav').classList.toggle('open',show);
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
const title=document.title;
$('lang').onclick=()=>{
  const en=document.documentElement.lang!=='en';
  document.documentElement.lang=en?'en':'zh-CN';
  document.title=en?document.body.dataset.title || 'Mote Linux — A lightweight Arch-based desktop':title;
  document.querySelectorAll('[data-en]').forEach(node=>{
    node.dataset.zh ??= node.textContent;
    node.textContent=en?node.dataset.en:node.dataset.zh;
  });
};
const mark=$('mark');
if (mark) {
  variants.unshift(mark.textContent);
  let current=0;
  $('switch').onclick=()=>{
    current=(current+1)%variants.length;
    mark.textContent=variants[current];
    mark.classList.toggle('small',current===1);
    $('command').textContent=['fastfetch','mote-fetch small','mote-fetch ascii'][current];
  };
}

customElements.define('mote-gallery', class extends HTMLElement {
  connectedCallback() {
    const dialog = this.querySelector('dialog');
    dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
    this.querySelectorAll('[data-art]').forEach(button => {
      button.onclick = () => {
        dialog.querySelector('img').src = button.querySelector('img').src;
        dialog.showModal();
      };
    });
  }
});
