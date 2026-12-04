(function(){
  var d=document,b=d.body;
  // age check for the 18+ list
  var yes=d.getElementById('age-yes'),gate=d.getElementById('age'),box=d.getElementById('gated'),tpl=d.getElementById('adult');
  function show(){box.appendChild(tpl.content.cloneNode(true));box.hidden=false;gate.hidden=true;}
  try{if(sessionStorage.getItem('as18')==='1')show();}catch(e){}
  yes.addEventListener('click',function(){show();try{sessionStorage.setItem('as18','1')}catch(e){}var f=box.querySelector('li');if(f){f.tabIndex=-1;f.focus({preventScroll:true})}});
  // current section in the desktop menu
  var links=d.querySelectorAll('.bar .nav a'),map={};
  links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){var a=map[en.target.id];if(!a)return;if(en.isIntersecting){links.forEach(function(l){l.removeAttribute('aria-current')});a.setAttribute('aria-current','true')}})},{rootMargin:'-45% 0px -50% 0px'});
    d.querySelectorAll('main section[id]').forEach(function(s){io.observe(s)});
  }
})();
