/* Shared world chrome: tells first-time visitors this is a portfolio, which world they are in, and how to get home. */
(function(){
'use strict';
var WORLDS=['arcanum','grimoire','orrery','incantation','academy','between','skyline','selected-works','neon-aurora'];
var NAMES={arcanum:'Arcanum',grimoire:'Grimoire',orrery:'Orrery',incantation:'Incantation',academy:'Academy',between:'The World Between Worlds',skyline:'Skyline','selected-works':'Selected Works','neon-aurora':'Neon Aurora'};
var HOW={arcanum:'Scroll to travel.',grimoire:matchMedia('(max-width:820px),(max-height:520px)').matches?'Swipe to turn pages.':'Scroll to turn pages.',orrery:'Scroll to orbit.',incantation:'Type a spell, or help.',academy:'Scroll to level up.',between:'Scroll to walk in.',skyline:'Scroll to ride the lift.','selected-works':'Scroll the gallery.','neon-aurora':'Scroll the city.'};


var file=(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
var i=WORLDS.indexOf(file);if(i<0)return;
var num=('0'+(i+1)).slice(-2),name=NAMES[file];

function get(k){try{return sessionStorage.getItem(k);}catch(e){return null;}}
function set(k){try{sessionStorage.setItem(k,'1');}catch(e){}}

var hub=document.querySelector('.jr-hub');
if(hub)hub.setAttribute('title','Back to the home page and all nine worlds');

/* A strip beside the Home button, in the same row, so it never covers a world's title or start button.
   First world this session: how to move through it, a CV link and a close button. Later worlds: just the name, briefly. */
var first=!get('jr-seen');
var note=document.createElement('div');
note.className='jr-note';
note.innerHTML='<span class="jr-x" role="status"><small>'+(first?'<i>Portfolio · </i>':'')+'World '+num+' of 09</small><strong>'+(first?HOW[file]:name)+'</strong></span>'+
  (first?'<a href="index.html#plain">Plain CV</a><button type="button" aria-label="Close this note"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button>':'');
(hub?hub.parentNode:document.body).insertBefore(note,hub?hub.nextSibling:null);
set('jr-seen');

var t;
function hide(){
  clearTimeout(t);
  if(note.contains(document.activeElement)&&hub)hub.focus({preventScroll:true});
  note.classList.remove('on');
}
function later(ms){clearTimeout(t);t=setTimeout(hide,ms);}
setTimeout(function(){note.classList.add('on');later(first?14000:3200);},first?900:500);
/* never disappears while someone is reading it with the pointer or tabbing through it */
note.addEventListener('pointerenter',function(){clearTimeout(t);});
note.addEventListener('pointerleave',function(){if(!note.contains(document.activeElement))later(4000);});
note.addEventListener('focusin',function(){clearTimeout(t);});
note.addEventListener('focusout',function(e){if(!note.contains(e.relatedTarget))later(4000);});
var btn=note.querySelector('button');if(btn)btn.addEventListener('click',hide);

/* Esc dismisses the note. It never navigates: leaving a world is always a deliberate click on Home. */
window.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&note.classList.contains('on'))hide();
});
})();
