import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play, Leaf } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import './EditorialHero.css';
import {ProductVisual} from './ProductCard';

const slides = [
  {word:'Softness',name:'Facial Tissues',short:'Facial',id:'facial-tissues',color:'#6f8867',position:'0% 0%',caption:'A little softness. Right where you need it.'},
  {word:'Comfort',name:'Toilet Tissue Rolls',short:'Toilet Rolls',id:'toilet-tissue',color:'#8aa49a',position:'100% 0%',caption:'Comfort in the simplest moments.'},
  {word:'Fresh',name:'M Fold Tissues',short:'M Fold',id:'m-fold-tissues',color:'#a5ad87',position:'0% 100%',caption:'Considered care for shared spaces.'},
  {word:'Gather',name:'Tissue Napkins',short:'Napkins',id:'paper-napkins',color:'#b89e89',position:'100% 100%',caption:'Thoughtful details. Beautifully shared.'},
];
const times=[0,.031,.134,.206,.278,.34,.412,.485,.546,.583,.62,.69,.79,.85,.93,1];
const cover=[0,.006,.012,.023,.047,.07,.105,.158,.246,.55,.825,.9,.94,.956,.975,1];
const factors=[.4,.3,.15,.55,.75];
const smooth = t=>t*t*(3-2*t);
function coverage(t){let i=0;while(i<times.length-2&&t>times[i+1])i++;const k=Math.min(1,Math.max(0,(t-times[i])/(times[i+1]-times[i])));return cover[i]+(cover[i+1]-cover[i])*smooth(k)}
const props=[{x:335,y:180,w:84,kind:'tissue',rot:-20},{x:275,y:550,w:90,kind:'leaf',rot:-30},{x:1090,y:230,w:85,kind:'leaf',rot:30},{x:1050,y:585,w:110,kind:'tissue',rot:18},{x:960,y:150,w:35,kind:'petal',rot:20},{x:1210,y:660,w:45,kind:'petal',rot:-15}];

export default function EditorialHero(){
  const root=useRef(null),panels=useRef([]),activeRef=useRef(0),busy=useRef(false),lastInput=useRef(performance.now()),animation=useRef(0),pointer=useRef(null);
  const reduced=useReducedMotion();
  const [active,setActive]=useState(0),[playing,setPlaying]=useState(true),[assetReady,setAssetReady]=useState(false);
  useEffect(()=>{const img=new Image();img.onload=()=>setAssetReady(true);img.src='/images/velora-slider.png';return()=>{img.onload=null}},[]);
  useEffect(()=>{const el=root.current;const resize=()=>{const w=el.clientWidth,h=el.clientHeight;const mobile=w<=820||h>w;const u=mobile?Math.min(w/640,(h-150)/620):Math.min(w/1440,h/900);el.style.setProperty('--slider-u',u+'px');el.style.setProperty('--slider-frame-width',1440*u+'px');const ctx=document.createElement('canvas').getContext('2d');ctx.font='800 100px Manrope, sans-serif';el.querySelectorAll('.editorial-word').forEach((word,i)=>{const text=slides[i].word;const ratio=ctx.measureText(text).width/100-.075*(text.length-1);const available=mobile?Math.min(1440,w/u)*.91:1330;const size=Math.min(i===2?350:i===3?310:280,available/ratio);word.style.fontSize=(size*u)+'px';word.style.top=((403.5-size*.501)*u)+'px'});};resize();document.fonts.ready.then(()=>{if(el.isConnected)resize()});const observer=new ResizeObserver(resize);observer.observe(el);return()=>observer.disconnect()},[]);
  const goTo=useCallback((index,dir,user=true)=>{
    if(busy.current)return;const next=(index+slides.length)%slides.length,previous=activeRef.current;if(next===previous)return;if(user)lastInput.current=performance.now();
    if(reduced){activeRef.current=next;setActive(next);return}
    const old=panels.current[previous],incoming=panels.current[next];if(!old||!incoming)return;busy.current=true;
    incoming.style.display='block';incoming.style.zIndex='1';incoming.style.visibility='visible';old.style.zIndex='2';
    const oldLayers=[...old.querySelectorAll('.editorial-layer')],newLayers=[...incoming.querySelectorAll('.editorial-layer')];
    const width=parseFloat(getComputedStyle(root.current).getPropertyValue('--slider-frame-width'))||innerWidth;const start=performance.now();
    const tick=now=>{const t=Math.min((now-start)/970,1),c=coverage(t),kt=Math.max(0,Math.min(1,(t-.5)/.42)),k=1-(1-kt)*(1-kt);old.style.clipPath=dir>0?`inset(0 ${c*100}% 0 0)`:`inset(0 0 0 ${c*100}%)`;oldLayers.forEach(l=>l.style.transform=`translateX(${-dir*c*.14*width}px)`);newLayers.forEach((l,i)=>l.style.transform=`translateX(${dir*(1-k)*factors[i]*width}px)`);
      if(t<1){animation.current=requestAnimationFrame(tick)}else{old.style.display='';old.style.zIndex='';old.style.clipPath='';incoming.style.display='';incoming.style.zIndex='';incoming.style.visibility='';oldLayers.forEach(l=>l.style.transform='');newLayers.forEach(l=>l.style.transform='');activeRef.current=next;setActive(next);busy.current=false}
    };animation.current=requestAnimationFrame(tick);
  },[reduced]);
  useEffect(()=>()=>cancelAnimationFrame(animation.current),[]);
  useEffect(()=>{if(!playing||reduced)return;const timer=setInterval(()=>{if(document.hidden||performance.now()-lastInput.current<6000)return;const rect=root.current.getBoundingClientRect();if(rect.bottom<innerHeight*.5||rect.top>innerHeight*.5)return;goTo(activeRef.current+1,1,false)},2600);return()=>clearInterval(timer)},[playing,reduced,goTo]);
  const keyboard=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.matches('input,textarea,select'))return;e.preventDefault();const d=e.key==='ArrowRight'?1:-1;goTo(activeRef.current+d,d)};
  const endSwipe=e=>{const p=pointer.current;pointer.current=null;if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){const d=dx<0?1:-1;goTo(activeRef.current+d,d)}};
  return <section ref={root} className={'editorial-hero'+(assetReady?' has-cutouts':'')} aria-label="Velora product collection" aria-roledescription="carousel" onKeyDown={keyboard} onPointerDown={e=>{if(e.target.closest('a,button'))return;pointer.current={x:e.clientX,y:e.clientY}}} onPointerUp={endSwipe} onPointerCancel={()=>pointer.current=null} style={{background:slides[active].color}}>
    <div className="editorial-panels">{slides.map((s,i)=><div key={s.id} ref={el=>panels.current[i]=el} className={'editorial-slide'+(i===active?' is-current':'')} aria-hidden={i!==active} style={{background:s.color,'--sprite-position':s.position,'--variant-color':s.color}}><div className="editorial-frame">
      <div className="editorial-layer word-layer"><span className={'editorial-word word-'+i}>{s.word}</span></div>
      <div className="editorial-layer shadow-layer"><i className="product-floor-shadow"/><i className="prop-floor-shadow left"/><i className="prop-floor-shadow right"/></div>
      <div className="editorial-layer object-layer"><div className={'editorial-product'+(s.id==='m-fold-tissues'?' editorial-mfold':'')} role="img" aria-label={'Illustrative Velora '+s.name+' product concept'}>{s.id==='m-fold-tissues'?<img className="editorial-dedicated-product" src="/images/velora-m-fold-tissues.png" alt="Velora M Fold tissues"/>:s.id==='facial-tissues'?<img className="editorial-dedicated-product" src="/images/velora-facial-tissues.png" alt="Velora premium facial tissues"/>:s.id==='wet-wipes'?<img className="editorial-dedicated-product" src="/images/velora-wet-wipes.png" alt="Velora wet wipes"/>:s.id==='paper-napkins'?<img className="editorial-dedicated-product" src="/images/velora-tissue-napkins.png" alt="Velora tissue napkins"/>:s.id==='toilet-tissue'?<img className="editorial-dedicated-product" src="/images/velora-toilet-rolls.png" alt="Velora toilet rolls"/>:<img className="editorial-velora-badge" src="/images/velora-logo.png" alt=""/>}{!assetReady&&s.id!=='m-fold-tissues'&&s.id!=='facial-tissues'&&s.id!=='wet-wipes'&&s.id!=='paper-napkins'&&s.id!=='toilet-tissue'&&<div className="editorial-placeholder"><img src="/images/velora-hero.png" alt=""/></div>}</div></div>
      <div className="editorial-layer props-layer">{props.map((p,j)=><span key={j} className={'editorial-prop prop-'+p.kind} style={{left:`calc(${p.x} * var(--slider-u))`,top:`calc(${p.y} * var(--slider-u))`,width:`calc(${p.w} * var(--slider-u))`,'--base-rotation':p.rot+'deg','--bob-time':`${3.2+j*.31}s`,'--bob-delay':`${-j*.59}s`}}><i/></span>)}</div>
      <div className="editorial-layer corner-layer"><span className="editorial-corner corner-left"><i/></span><span className="editorial-corner corner-right"><i/></span></div>
    </div></div>)}</div>
    <div className="editorial-topline"><span className="editorial-kicker"><Leaf size={14}/> PURE COMFORT. CRAFTED WITH CARE.</span><span className="editorial-edition">THE EVERYDAY COLLECTION</span></div>
    <nav className="editorial-tabs" aria-label="Product variants">{slides.map((s,i)=><button key={s.id} aria-current={active===i?'true':undefined} aria-label={'Show '+s.name} onClick={()=>goTo(i,i>active?1:-1)}>{s.short}<span/></button>)}</nav>
    <div className="editorial-product-info" aria-live="polite"><span>{String(active+1).padStart(2,'0')} / 04</span><p>{slides[active].caption}</p></div>
    <div className="editorial-bottom"><button className="editorial-prev" aria-label="Previous slide" onClick={()=>goTo(activeRef.current-1,-1)}><ChevronLeft strokeWidth={1.2}/><span>PREV</span></button><Link className="editorial-explore" to={'/products/'+slides[active].id}>EXPLORE {slides[active].short.toUpperCase()}<span/></Link><button className="editorial-next" aria-label="Next slide" onClick={()=>goTo(activeRef.current+1,1)}><span>NEXT</span><ChevronRight strokeWidth={1.2}/></button></div>
    <button className="editorial-pause" aria-label={playing?'Pause slideshow':'Play slideshow'} aria-pressed={playing} onClick={()=>{lastInput.current=performance.now();setPlaying(!playing)}} disabled={!!reduced}>{playing?<Pause size={13}/>:<Play size={13}/>}</button>
    <span className="editorial-swipe">SWIPE TO EXPLORE</span>
  </section>;
}

