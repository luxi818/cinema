document.querySelectorAll('.tabs button').forEach(button=>{
  button.addEventListener('click',()=>{
    for(const item of button.parentElement.children) item.setAttribute('aria-pressed',item===button);
    const tag=button.textContent;
    document.querySelectorAll('[data-tags]').forEach(item=>{
      item.hidden=tag!=='全部'&&!item.dataset.tags.includes(tag);
    });
  });
});
