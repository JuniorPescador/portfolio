// Motion boot, inlined as the first thing in <body> so it runs before the first paint.
//
// The page is born visible. Only when the browser can animate does it add `html.anima`
// (which hides the hero's `.anim` blocks) and then `html.vai` (which plays them in) two frames
// after the hero is in the DOM.
// Every safety net points to "visible":
// - at 0.4 s, if the animation clock has not moved (a view that renders no frames: hidden
//   in-app browser, occluded window), it gives up animating;
// - 2.5 s reveals anyway, 5 s drops the animated mode, and so does a tab sent to the background;
// - giving up also cancels the running transitions: with a frozen clock a started fade stays at
//   opacity 0 even after the class is gone (measured, issue #12).
// Only <html> classes change, so React hydration never sees a mismatch on the section elements.
export const motionBoot = `(function(){
  var d=document,r=d.documentElement;
  try{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)||d.visibilityState==='hidden')return;
  }catch(e){return}
  var fim=function(){
    r.classList.remove('anima');
    try{d.getAnimations().forEach(function(a){if(a.transitionProperty)a.cancel()})}catch(e){}
  };
  r.classList.add('anima');
  var vai=function(){r.classList.add('vai')};
  // play as soon as the hero exists (DOMContentLoaded waits for the whole streamed page)
  var n=0;(function espera(){
    if(d.querySelector('.palco'))requestAnimationFrame(function(){requestAnimationFrame(vai)});
    else if(++n<180)requestAnimationFrame(espera);
  })();
  setTimeout(function(){if(!(d.timeline&&d.timeline.currentTime))fim()},400);
  setTimeout(vai,2500);
  setTimeout(fim,5000);
  d.addEventListener('visibilitychange',function(){if(d.visibilityState==='hidden')fim()});
})();`;
