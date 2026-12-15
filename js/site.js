// Mobile menu toggle. Without JavaScript the menu is always shown.
(function(){
  var b=document.querySelector('.nav-toggle'), n=document.getElementById('site-nav');
  if(!b||!n) return;
  b.addEventListener('click',function(){
    var open=n.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');
  });
})();
// Pause looping figure videos for visitors who prefer reduced motion
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });
}
