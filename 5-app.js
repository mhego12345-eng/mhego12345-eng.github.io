(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  var f=document.getElementById('f');
  f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
    var t='السلام عليكم أستاذ محمد،\nالاسم: '+d.get('n')+(d.get('p')?'\nالموبايل: '+d.get('p'):'')+'\nنوع القضية: '+d.get('t')+'\nالموضوع: '+d.get('m');
    window.open('https://wa.me/'+window.WA+'?text='+encodeURIComponent(t),'_blank','noopener')});
  // 3D: only on capable devices, after first paint, when the section nears the screen
  var c=navigator.connection||{};
  var ok=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!c.saveData&&(navigator.hardwareConcurrency||2)>=4&&(navigator.deviceMemory||4)>=4&&!/2g/.test(c.effectiveType||'');
  var host=document.getElementById('scene');
  if(ok&&host){
    try{var cv=document.createElement('canvas');if(!(cv.getContext('webgl2')||cv.getContext('webgl')))ok=false}catch(x){ok=false}
  }
  if(ok&&host){
    var lo=new IntersectionObserver(function(es){if(es[0].isIntersecting){lo.disconnect();
      import('./js/scales.js').then(function(m){m.start(host)}).catch(function(){})}},{rootMargin:'400px'});
    var go=function(){lo.observe(host)};
    'requestIdleCallback' in window?requestIdleCallback(go,{timeout:2500}):setTimeout(go,1500);
  }
})();
