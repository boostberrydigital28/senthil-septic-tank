const q=s=>document.querySelector(s),nav=q('nav'),m=q('#menu');
m.onclick=()=>m.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.onclick=()=>{nav.classList.remove('open');m.setAttribute('aria-expanded',false)};
const d=q('dialog');if(d){document.querySelectorAll('.gal button').forEach(b=>b.onclick=()=>{const i=b.firstElementChild,v=d.querySelector('img');v.src=i.src;v.alt=i.alt;d.showModal()});d.onclick=e=>{if(e.target.tagName!='IMG')d.close()}}
const f=q('form');if(f)f.onsubmit=async e=>{e.preventDefault();const s=f.querySelector('[role=status]'),b=f.querySelector('.btn');b.disabled=true;s.textContent='…';
try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f))});if(!r.ok)throw 0;s.textContent=f.dataset.ok;f.reset()}catch{s.textContent=f.dataset.err}b.disabled=false};
