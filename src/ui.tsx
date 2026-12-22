import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { ElementType, ReactNode, useMemo, useRef, useState } from 'react';

export function FadeIn({ children, as = 'div', delay = 0, duration = 0.7, x = 0, y = 30, className }:
  { children: ReactNode; as?: ElementType; delay?: number; duration?: number; x?: number; y?: number; className?: string }) {
  const M = useMemo(() => motion.create(as as 'div'), [as]);
  return <M className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}>{children}</M>;
}

export function Magnet({ children, padding = 150, strength = 3 }: { children: ReactNode; padding?: number; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, set] = useState({ x: 0, y: 0, on: false });
  return <div ref={ref} style={{ padding, margin: -padding }}
    onMouseMove={e => { const r = ref.current!.getBoundingClientRect(); set({ x: (e.clientX - r.left - r.width / 2) / strength, y: (e.clientY - r.top - r.height / 2) / strength, on: true }); }}
    onMouseLeave={() => set({ x: 0, y: 0, on: false })}>
    <div style={{ transform: `translate3d(${s.x}px,${s.y}px,0)`, transition: s.on ? 'transform .3s ease-out' : 'transform .6s ease-in-out', willChange: 'transform' }}>{children}</div>
  </div>;
}

export const ContactButton = () => (
  <button className="contact-btn shrink-0 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
    style={{ background: 'linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)', boxShadow: '0px 4px 4px rgba(181,1,167,.25), 4px 4px 12px #7721B1 inset', outline: '2px solid white', outlineOffset: '-3px' }}>Contact Me</button>
);

export const LiveProjectButton = () => (
  <button className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10">Live Project</button>
);

function Char({ c, p, range }: { c: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.2, 1]);
  return <span className="relative inline-block"><span className="invisible">{c}</span><motion.span aria-hidden className="absolute left-0 top-0" style={{ opacity }}>{c}</motion.span></span>;
}

export function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  let n = 0;
  return <p ref={ref} aria-label={text} className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]" style={{ fontSize: 'clamp(1rem,2vw,1.35rem)' }}>
    {text.split(' ').map((w, i) => { const start = n; n += w.length + 1;
      return <span key={i}><span aria-hidden className="inline-block whitespace-nowrap">{[...w].map((c, j) =>
        <Char key={j} c={c} p={scrollYProgress} range={[(start + j) / text.length, (start + j + 1) / text.length]} />)}</span>{' '}</span>; })}
  </p>;
}
