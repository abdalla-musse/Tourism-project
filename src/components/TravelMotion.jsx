import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import './travel-motion.css';

const REVEAL = '.hm-reveal,.tr-feature-copy,.tr-feature-media,.tr-section-title,.tr-type-card,.tr-metrics > *, .tp-heading-row,.tp-chip,.tp-filterbar,.tp-empty,.tp-card,.tp-about-image,.tp-about-grid > div:last-child,.tp-mini-card,.tp-contact-intro,.tp-contact-form,.tp-bottom-cta,.tr-footer-grid > div';

export default function TravelMotion(){
 const {pathname}=useLocation();
 useEffect(()=>{
  const root=document.querySelector('.tr-home');
  if(!root)return;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  let stop=()=>{};
  const activate=()=>{
   stop();
   if(preference.matches)return;
   const seen=new WeakSet(),animations=new Set();
   const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
     if(!entry.isIntersecting)return;
     const node=entry.target;
     observer.unobserve(node);
     if(node.matches(':focus-within'))return;
     const siblings=Array.from(node.parentElement?.children||[]);
     const index=Math.max(0,siblings.indexOf(node));
     const delay=Math.min(index,4)*72;
     // Individual translate preserves an existing rotation or hover transform.
     const anim=node.animate([{opacity:.2,translate:'0 22px'},{opacity:1,translate:'0 0'}],{duration:620,delay,easing:'cubic-bezier(.2,.8,.25,1)',fill:'backwards'});
     animations.add(anim);anim.finished.catch(()=>{}).finally(()=>animations.delete(anim));
    });
   },{threshold:.08}):null;
   const scan=()=>{
    if(!observer)return;
    root.querySelectorAll(REVEAL).forEach(node=>{
     if(seen.has(node))return;
     seen.add(node);
     // Avoid initial flashes: entry animation handles the top viewport.
     if(node.getBoundingClientRect().top>innerHeight*.92)observer.observe(node);
    });
   };
   scan();
   const mutation=new MutationObserver(scan);
   mutation.observe(root,{childList:true,subtree:true});
   const hero=root.querySelector('.tr-hero,.tp-hero');
   const backdrop=hero?.querySelector('.tm-backdrop');
   const mobile=window.matchMedia('(max-width: 850px)');
   let frame=0;
   const paint=()=>{
    frame=0;
    if(!backdrop)return;
    if(mobile.matches){backdrop.style.removeProperty('--tm-parallax');return;}
    const delta=Math.max(0,Math.min(36,-hero.getBoundingClientRect().top*.13));
    backdrop.style.setProperty('--tm-parallax',delta+'px');
   };
   const scroll=()=>{if(!frame)frame=requestAnimationFrame(paint)};
   if(backdrop){window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);scroll();}
   stop=()=>{
    observer?.disconnect();mutation.disconnect();animations.forEach(a=>a.cancel());
    window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);
    if(frame)cancelAnimationFrame(frame);backdrop?.style.removeProperty('--tm-parallax');
   };
  };
  activate();preference.addEventListener('change',activate);
  return ()=>{stop();preference.removeEventListener('change',activate);};
 },[pathname]);
 return null;
}
