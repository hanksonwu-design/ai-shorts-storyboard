(function(){
  // 放大圖
  var lb=document.getElementById('lb'), img=lb.querySelector('img'), cap=lb.querySelector('figcaption');
  var items=[].slice.call(document.querySelectorAll('.zoom')), cur=-1;
  function show(i){ if(!items.length) return; cur=(i+items.length)%items.length; var b=items[cur];
    img.src=b.getAttribute('data-full'); cap.textContent=b.getAttribute('data-cap')||''; lb.hidden=false; document.body.style.overflow='hidden'; }
  function hide(){ lb.hidden=true; img.removeAttribute('src'); document.body.style.overflow=''; }
  items.forEach(function(b,i){ b.addEventListener('click',function(){ show(i); }); });
  lb.querySelector('.lb-x').addEventListener('click',hide);
  lb.querySelector('.lb-prev').addEventListener('click',function(e){ e.stopPropagation(); show(cur-1); });
  lb.querySelector('.lb-next').addEventListener('click',function(e){ e.stopPropagation(); show(cur+1); });
  lb.addEventListener('click',function(e){ if(e.target===lb) hide(); });
  document.addEventListener('keydown',function(e){ if(lb.hidden) return;
    if(e.key==='Escape') hide(); else if(e.key==='ArrowLeft') show(cur-1); else if(e.key==='ArrowRight') show(cur+1); });
  // 複製提示詞
  document.querySelectorAll('.copy').forEach(function(b){ b.addEventListener('click',function(){
    var t=b.getAttribute('data-copy'), old=b.textContent;
    function ok(){ b.textContent='已複製'; setTimeout(function(){ b.textContent=old; },1500); }
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(ok,fallback); } else fallback();
    function fallback(){ var a=document.createElement('textarea'); a.value=t; document.body.appendChild(a); a.select();
      try{ document.execCommand('copy'); ok(); }catch(e){} document.body.removeChild(a); }
  }); });
  // 目前看到第幾鏡
  var nav=document.querySelector('.shotnav');
  if(nav&&'IntersectionObserver' in window){
    var links={}; nav.querySelectorAll('a').forEach(function(a){ links[a.getAttribute('href').slice(1)]=a; });
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){
      nav.querySelectorAll('a.on').forEach(function(a){ a.classList.remove('on'); });
      var a=links[e.target.id]; if(a){ a.classList.add('on'); nav.scrollLeft=a.offsetLeft-nav.offsetLeft-nav.clientWidth/2+a.offsetWidth/2; } } }); },
      {rootMargin:'-80px 0px -70% 0px'});
    document.querySelectorAll('.shot').forEach(function(s){ io.observe(s); });
  }
})();
