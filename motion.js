(()=>{
 'use strict';
 const deck=window.deck;
 if(!deck)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=!reduced.matches,animations=[];
 const toggle=document.createElement('button');
 toggle.id='motionToggle';toggle.type='button';
 document.body.append(toggle);
 function sync(){toggle.textContent=enabled?'모션 켜짐':'모션 꺼짐';toggle.setAttribute('aria-pressed',String(enabled));toggle.setAttribute('aria-label','애니메이션 사용');document.body.classList.toggle('motion-off',!enabled)}
 function cancel(){animations.forEach(a=>a.cancel());animations=[]}
 function play(slide,direction){
  cancel();if(!enabled)return;
  const groups=[...slide.querySelectorAll('.content > *, .identity-main, .identity-side, .tool-left, .tool-right, .screen-intro, .phone-row, .closing-type, .contact-bottom')];
  groups.forEach((el,i)=>animations.push(el.animate([{opacity:0,transform:`translate3d(${direction*20}px,28px,0)`},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:850,delay:Math.min(i*85,300),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})));
  const cards=slide.querySelectorAll('.project-list > button,.pipeline-row > div,.data-columns > article,.validation-flow > article,.service-flow-grid > article,.mv-flow > div,.terre-feature-grid > article,.jobis-image-grid > figure');
  cards.forEach((el,i)=>animations.push(el.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{duration:700,delay:180+i*70,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})));
  slide.querySelectorAll('.score-track i,.chunk-bars i').forEach((el,i)=>animations.push(el.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:1050,delay:250+i*90,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})));
  slide.querySelectorAll('.score-track i,.chunk-bars i').forEach(el=>el.style.transformOrigin='left');
 }
 const original=deck.showSlide.bind(deck);
 deck.showSlide=function(index){const before=this.currentSlide;original(index);if(before!==this.currentSlide){play(this.slides[this.currentSlide],this.currentSlide>=before?1:-1);history.replaceState(null,'','#slide-'+(this.currentSlide+1))}};
 toggle.onclick=()=>{enabled=!enabled;cancel();sync();if(enabled)play(deck.slides[deck.currentSlide],1)};
 reduced.addEventListener('change',e=>{enabled=!e.matches;cancel();sync()});
 sync();
 const requested=location.hash.match(/^#slide-(\d+)$/);
 if(requested)deck.showSlide(Number(requested[1])-1);
 else play(deck.slides[deck.currentSlide],1);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
})();
