(function(){
  var box=document.getElementById('lightbox'); if(!box) return;
  var img=box.querySelector('img'), cap=box.querySelector('p');
  function close(){box.hidden=true;img.removeAttribute('src');document.body.style.overflow='';}
  document.querySelectorAll('a.lb').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      img.src=a.getAttribute('href');
      var fc=a.parentNode.querySelector('figcaption');
      var ai=a.querySelector('img');img.alt=fc?fc.textContent:(ai?ai.alt:''); cap.textContent=img.alt;
      box.hidden=false; document.body.style.overflow='hidden';
    });
  });
  box.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)close();});
})();
