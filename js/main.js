document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{
 const f=b.dataset.f;
 document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));
 document.querySelectorAll('.card').forEach(c=>{c.hidden=!(f==='Всё'||c.dataset.tags.split(' ').includes(f))});
}));
