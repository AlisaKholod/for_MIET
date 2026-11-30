document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{
 const f=b.dataset.f;
 document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));
 document.querySelectorAll('.card').forEach(c=>{c.style.opacity=(f==='Всё'||c.dataset.tags.split(' ').includes(f))?'1':'.25'});
}));
