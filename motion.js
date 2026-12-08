(()=>{
 'use strict';
 const deck=window.deck;
 if(!deck)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=!reduced.matches,animations=[];
 function sync(){document.body.classList.toggle('motion-off',!enabled)}
 // Fit inside the visible viewport with room for header and navigation.
 deck.scale=function(){
  const bounds=document.querySelector('.deck-viewport').getBoundingClientRect();
  const width=bounds.width,height=bounds.height,top=20,bottom=64,side=16;
  const availableHeight=Math.max(1,height-top-bottom);
  const factor=Math.min(Math.max(1,width-side*2)/1920,availableHeight/1080);
  this.stage.style.transform=`translate(${(width-1920*factor)/2}px,${top+(availableHeight-1080*factor)/2}px) scale(${factor})`;
 };
 deck.scale();
 window.visualViewport?.addEventListener('resize',()=>deck.scale());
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
 reduced.addEventListener('change',e=>{enabled=!e.matches;cancel();sync()});
 sync();
 const requested=location.hash.match(/^#slide-(\d+)$/);
 if(requested)deck.showSlide(Number(requested[1])-1);
 else play(deck.slides[deck.currentSlide],1);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
})();
