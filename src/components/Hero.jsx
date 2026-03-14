import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight, Calendar, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCountUp, useScrollReveal } from '../hooks/useScrollReveal';
import { store } from '../store/appStore';

const WORDS = ['Robotics', 'Embedded Systems', 'Telecom', 'AI & Machine Learning', 'Programming'];

function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); let animId;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize(); window.addEventListener('resize', resize);
    const N = 40;
    const pts = Array.from({ length: N }, () => ({ x:Math.random()*canvas.width, y:Math.random()*canvas.height, vx:(Math.random()-0.5)*0.35, vy:(Math.random()-0.5)*0.35, r:Math.random()*1.8+0.8 }));
    const draw = () => {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      pts.forEach(p => { p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>canvas.width)p.vx*=-1; if(p.y<0||p.y>canvas.height)p.vy*=-1; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle='rgba(147,197,253,0.5)'; ctx.fill(); });
      for(let i=0;i<N;i++) for(let j=i+1;j<N;j++) { const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy); if(d<100){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(147,197,253,${0.15*(1-d/100)})`;ctx.lineWidth=0.7;ctx.stroke();} }
      animId = requestAnimationFrame(draw);
    };
    draw(); return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex:1}} />;
}

function TypingText() {
  const [display,setDisplay]=useState(''); const [wi,setWi]=useState(0); const [ci,setCi]=useState(0); const [del,setDel]=useState(false);
  useEffect(() => {
    const word=WORDS[wi]; let delay=del?45:95; if(!del&&ci===word.length)delay=1400; if(del&&ci===0)delay=300;
    const t=setTimeout(()=>{ if(!del&&ci<word.length){setDisplay(word.slice(0,ci+1));setCi(c=>c+1);}else if(!del&&ci===word.length)setDel(true);else if(del&&ci>0){setDisplay(word.slice(0,ci-1));setCi(c=>c-1);}else{setDel(false);setWi(i=>(i+1)%WORDS.length);} },delay);
    return ()=>clearTimeout(t);
  },[ci,del,wi]);
  return <span className="text-blue-300">{display}<span className="cursor-blink"/></span>;
}

function StatCounter({ value, label }) {
  const [ref,visible]=useScrollReveal(); const count=useCountUp(value,1600,visible);
  return (
    <div ref={ref} className={`reveal bg-white/5 border border-white/10 rounded-xl py-3 px-4 ${visible?'visible':''}`}>
      <div className="font-heading text-2xl font-bold text-white">{count}+</div>
      <div className="text-blue-300 text-xs font-medium mt-0.5">{label}</div>
    </div>
  );
}

export default function Hero() {
  const slides = store.getSlides().filter(s => s.active).sort((a,b) => a.order - b.order);
  const [slide,setSlide]=useState(0); const [paused,setPaused]=useState(false);
  const next=useCallback(()=>setSlide(s=>(s+1)%slides.length),[slides.length]);
  const prev=useCallback(()=>setSlide(s=>(s-1+slides.length)%slides.length),[slides.length]);
  useEffect(()=>{ if(paused||slides.length===0)return; const iv=setInterval(next,5000); return()=>clearInterval(iv); },[paused,next,slides.length]);

  const scrollTo=(id)=>document.querySelector(id)?.scrollIntoView({behavior:'smooth'});
  const current = slides[slide] || {};

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-blue-950">
      {/* Slide backgrounds */}
      <div className="absolute inset-0" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
        {slides.map((s,i)=>(
          <div key={s.id} className={`absolute inset-0 transition-opacity duration-700 ${i===slide?'opacity-100':'opacity-0'}`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient}`}/>
            <div className="absolute inset-0" style={{backgroundImage:'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)',backgroundSize:'48px 48px'}}/>
            <div className="absolute inset-0 flex items-center justify-center opacity-10"><div className="text-[18rem] select-none pointer-events-none">{s.icon}</div></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="inline-block text-xs font-bold bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full mb-2">{s.tag}</span>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight">{s.title}</h3>
                <p className="text-blue-200 text-sm mt-1">{s.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ParticleCanvas />
      <div className="absolute inset-0 bg-blue-950/55" style={{zIndex:2}}/>

      {slides.length > 1 && <>
        <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"><ChevronLeft size={20}/></button>
        <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"><ChevronRight size={20}/></button>
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_,i)=><button key={i} onClick={()=>setSlide(i)} className={`rounded-full transition-all duration-300 ${i===slide?'w-7 h-2 bg-white':'w-2 h-2 bg-white/40 hover:bg-white/70'}`}/>)}
        </div>
      </>}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-24" style={{zIndex:10}}>
        <div className="inline-flex items-center gap-2 bg-blue-600/25 border border-blue-400/30 text-blue-200 text-xs font-semibold tracking-widest px-4 py-2 rounded-full mb-6 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"/>ECE Discipline · Khulna University, Bangladesh
        </div>
        <h1 className="font-heading text-6xl sm:text-8xl lg:text-9xl font-bold text-white mb-3 tracking-tight leading-none">ROUTER</h1>
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="h-px w-16 bg-blue-400/50"/><p className="text-blue-200 text-sm sm:text-base font-medium tracking-[0.3em] uppercase">Innovate · Build · Compete</p><div className="h-px w-16 bg-blue-400/50"/>
        </div>
        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-2 leading-relaxed">The official student technology club — pushing the boundaries of</p>
        <p className="text-xl sm:text-2xl font-heading font-semibold mb-10 min-h-[2rem]"><TypingText/></p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button onClick={()=>scrollTo('#join')} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-9 py-4 rounded-xl transition-colors text-base group">Join ROUTER<ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform"/></button>
          <button onClick={()=>scrollTo('#events')} className="flex items-center gap-2 border border-blue-400/40 hover:border-blue-400 text-blue-200 hover:text-white font-semibold px-9 py-4 rounded-xl transition-colors text-base"><Calendar size={16}/>Explore Events</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {[{v:120,l:'Members'},{v:40,l:'Projects'},{v:25,l:'Workshops'},{v:15,l:'Awards'}].map(s=><StatCounter key={s.l} value={s.v} label={s.l}/>)}
        </div>
      </div>
      <button onClick={()=>scrollTo('#about')} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-blue-300/60 hover:text-blue-300 transition-colors animate-bounce" style={{zIndex:20}}><ChevronDown size={26}/></button>
    </section>
  );
}
