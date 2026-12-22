import { useEffect } from 'react';
import { ContactButton, FadeIn } from './ui';

const FACE = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_040619_2f6f349e-a4a7-40db-8e9b-03b6acd8b99a.png&w=1024&q=92';

export default function Hero() {
  useEffect(() => {
    if (document.getElementById('faceEngine')) return;
    const s = document.createElement('script');
    s.id = 'faceEngine'; s.src = '/living-portrait.js';
    document.body.appendChild(s);
  }, []);
  return <section className="relative h-screen flex flex-col" style={{ overflowX: 'clip' }}>
    <FadeIn as="nav" y={-20} className="relative z-20 flex justify-between px-6 md:px-10 pt-6 md:pt-8">
      {['About', 'Price', 'Projects', 'Contact'].map(l => <a key={l} href={`#${l.toLowerCase()}`} className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70">{l}</a>)}
    </FadeIn>
    <div className="overflow-hidden">
      <FadeIn delay={0.15} y={40}><h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5">Hi, i&apos;m Priya</h1></FadeIn>
    </div>
    <div className="hero-portrait-wrap" id="magnetWrap">
      <FadeIn delay={0.6}>
        <div className="hero-portrait-inner" id="magnetInner">
          <img id="faceFallback" src={FACE} alt="Portrait" />
          <canvas id="faceGl" aria-hidden="true" />
          <div id="faceProps" aria-hidden="true">
            <svg id="faceFly" viewBox="0 0 32 32"><path className="wing" d="M15 15C12 9.500 4.500 8.500 2 13c2.500 4.500 10 4.500 13 2z" /><path className="wing r" d="M17 15c3-5.500 10.500-6.500 13-2-2.500 4.500-10 4.500-13 2z" /><ellipse cx="16" cy="19.500" rx="4" ry="6.500" /><circle cx="16" cy="11.500" r="3.300" /></svg>
            <svg id="faceHand" viewBox="0 0 32 32"><path className="open" d="M10.500 16.500V8.200a1.800 1.800 0 0 1 3.600 0V14v-8a1.800 1.800 0 0 1 3.600 0V14 7a1.800 1.800 0 0 1 3.600 0v8-5a1.800 1.800 0 0 1 3.600 0v10.500c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-3.500-5.600c-.6-1 .1-2.2 1.200-2.400 1-.2 1.900.2 2.600 1z" /><path className="grab" d="M10.500 17v-3.300a1.800 1.800 0 0 1 3.600 0V14v-1.800a1.800 1.800 0 0 1 3.600 0V14v-1.300a1.800 1.800 0 0 1 3.600 0V14v-.3a1.800 1.800 0 0 1 3.600 0v6.800c0 5-3.400 8.500-8.400 8.500-3.600 0-5.7-1.6-7.6-4.6l-2.3-3.7c-.6-1 .1-2.2 1.2-2.4 1-.2 1.9.2 2.7 1z" /></svg>
          </div>
        </div>
      </FadeIn>
    </div>
    <div className="mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
      <FadeIn delay={0.35} y={20} className="relative z-20"><p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem,1.4vw,1.5rem)' }}>a 3d creator driven by crafting striking and unforgettable projects</p></FadeIn>
      <FadeIn delay={0.5} y={20} className="relative z-20"><ContactButton /></FadeIn>
    </div>
  </section>;
}
