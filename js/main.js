function track(name, data) {
  if (window.va) window.va('event', { name: name, data: data });
}

document.querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => {
  const f = b.dataset.f;
  document.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('.card').forEach(c => {
    c.hidden = !(f === 'Всё' || c.dataset.tags.split(' ').includes(f));
  });
  track('filter', { interest: f });
}));

document.querySelectorAll('a[href]').forEach(a => a.addEventListener('click', () => {
  track('cta_click', { target: a.getAttribute('href') });
}));
