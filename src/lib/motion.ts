// Motion boot, inlined as the first thing in <body> so it runs before the first paint.
//
// The page is born visible. Only when the browser can animate does it add `html.anima`
// (which hides the hero's `.anim` blocks) and then `html.vai` (which plays them in) two frames
// after the hero is in the DOM.
// Every safety net points to "visible": 2.5 s reveals anyway, 5 s drops the animated
// mode, and a tab sent to the background drops it too (a frozen transition there once
// left a whole landing page invisible). Only <html> classes change, so React hydration
// never sees a mismatch on the section elements.
export const motionBoot = `(function(){
  var d=document,r=d.documentElement;
  try{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)||d.visibilityState==='hidden')return;
  }catch(e){return}
  r.classList.add('anima');
  var vai=function(){r.classList.add('vai')};
  // play as soon as the hero exists (DOMContentLoaded waits for the whole streamed page)
  var n=0;(function espera(){
    if(d.querySelector('.palco'))requestAnimationFrame(function(){requestAnimationFrame(vai)});
    else if(++n<180)requestAnimationFrame(espera);
  })();
  setTimeout(vai,2500);
  setTimeout(function(){r.classList.remove('anima')},5000);
  d.addEventListener('visibilitychange',function(){if(d.visibilityState==='hidden')r.classList.remove('anima')});
})();`;
