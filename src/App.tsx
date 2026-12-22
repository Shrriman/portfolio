import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Hero from './Hero';
import { AnimatedText, ContactButton, FadeIn, LiveProjectButton } from './ui';

const CDN = 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
const GIFS = `1b8ef690-efca-480f-8ee9-e957ee765c45 ddfb9ec7-bcd9-4e67-b2a6-d96133675e32 3f1e89dc-a66c-4eb6-a1d6-5038d1a82350 afa48aac-ccf0-48dd-8f26-7a56b26c4d21 89d97acf-a51b-4410-ae45-1bec4ecfc502 9473cb17-0074-4f84-b65c-3e8d04588f64 7d852a75-118b-4abb-acd0-36547b48b98d 63502f6d-f6e7-4223-8990-c30338b84a6f 13299bdf-dcf0-4c24-b804-07e22d112d53 882b7a26-d261-448f-81ec-323e323bd0fd 12ef846b-927b-4abc-86b9-87ad25f3d2ad e012294b-de34-4222-9ef0-56d42bbf36cf 535c2658-44f0-4dd0-964a-9984d1d79e74 107c1aad-e4bb-4342-bb3e-660fefdf3431 75d3d025-0eec-493a-bd12-c34594d354a8 6aae6196-87e4-4189-85d0-cd495e3f0646 f65f7fc1-2c38-4509-b139-9f4c33d73a1c dbfa6ae6-88a1-43b2-bddd-eb28bba381fb 179d3b2f-79ad-4b49-9a97-3f7afd313ee4 6394135c-baa5-4a93-9831-0d0ae16bc3c0 e39f85d8-8eaf-42cc-92e4-96a670223fb0`.split(' ').map(g => `${CDN}${g}.gif`);

function Marquee() {
  const sec = useRef<HTMLElement>(null), a = useRef<HTMLDivElement>(null), b = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const top = sec.current!.getBoundingClientRect().top + window.scrollY;
      const o = (window.scrollY - top + window.innerHeight) * 0.3;
      a.current!.style.transform = `translateX(${o - 200}px)`;
      b.current!.style.transform = `translateX(${-(o - 200)}px)`;
    };
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <section ref={sec} className="pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 overflow-hidden">
    {[GIFS.slice(0, 11), GIFS.slice(11)].map((row, r) => <div key={r} ref={r ? b : a} className="flex gap-3" style={{ willChange: 'transform' }}>
      {[...row, ...row, ...row].map((s, i) => <img key={i} src={s} alt="" loading="lazy" className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover" />)}
    </div>)}
  </section>;
}

const FIG = 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/';
const DECOR: [string, string, number, number][] = [
  ['moon_icon.11395d36', 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] left-[1%] sm:left-[2%] md:left-[4%]', 0.1, -80],
  ['p59_1.4659672e', 'w-[100px] sm:w-[140px] md:w-[180px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]', 0.25, -80],
  ['lego_icon-1.703bb594', 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] right-[1%] sm:right-[2%] md:right-[4%]', 0.15, 80],
  ['Group_134-1.2e04f3ce', 'w-[130px] sm:w-[170px] md:w-[220px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]', 0.3, 80]];
const H2 = 'font-black uppercase leading-none tracking-tight text-center';
const BIG = { fontSize: 'clamp(3rem,12vw,160px)' };
const NUM = { fontSize: 'clamp(3rem,10vw,140px)' };

const About = () => <section id="about" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 gap-16 sm:gap-20 md:gap-24">
  {DECOR.map(([f, c, d, x]) => <FadeIn key={f} delay={d} x={x} y={0} duration={0.9} className={`absolute ${c}`}><img src={`${FIG}${f}.png`} alt="" className="w-full" /></FadeIn>)}
  <div className="relative flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
    <FadeIn y={40}><h2 className={`hero-heading ${H2}`} style={BIG}>About me</h2></FadeIn>
    <AnimatedText text="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!" />
  </div>
  <div className="relative"><ContactButton /></div>
</section>;

const SERVICES = [
  ['3D Modeling', 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.'],
  ['Rendering', 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.'],
  ['Motion Design', 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.'],
  ['Branding', 'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.'],
  ['Web Design', 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.']];

const Services = () => <section id="price" className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
  <h2 className={`${H2} mb-16 sm:mb-20 md:mb-28`} style={BIG}>Services</h2>
  <div className="max-w-5xl mx-auto">{SERVICES.map(([n, d], i) => <FadeIn key={n} delay={i * 0.1}>
    <div className={`flex items-center gap-5 sm:gap-10 py-8 sm:py-10 md:py-12 ${i ? 'border-t border-[#0C0C0C]/15' : ''}`}>
      <span className="font-black leading-none" style={NUM}>0{i + 1}</span>
      <div className="flex flex-col gap-2"><h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem,2.2vw,2.1rem)' }}>{n}</h3>
        <p className="font-light leading-relaxed max-w-2xl opacity-60" style={{ fontSize: 'clamp(0.85rem,1.6vw,1.25rem)' }}>{d}</p></div>
    </div></FadeIn>)}
  </div>
</section>;

const img = (id: string) => `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_${id}.png&w=1280&q=85`;
const PROJECTS = [
  { name: 'Nextlevel Studio', kind: 'Client', imgs: ['055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db', '055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8', '055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327'] },
  { name: 'Aura Brand Identity', kind: 'Personal', imgs: ['055654_911201c5-36d9-4bc6-bac7-331adfce159f', '055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1', '055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea'] },
  { name: 'Solaris Digital', kind: 'Client', imgs: ['055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f', '060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b', '055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee'] }];
const R = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

function Card({ p, i, progress }: { p: typeof PROJECTS[number]; i: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / PROJECTS.length, 1], [1, 1 - (PROJECTS.length - 1 - i) * 0.03]);
  const [a, b, c] = p.imgs.map(img);
  return <div className="h-[85vh] sticky top-24 md:top-32">
    <motion.article style={{ scale, top: i * 28 }} className={`relative origin-top border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 text-[#D7E2EA] ${R}`}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 md:mb-6">
        <span className="font-black leading-none" style={NUM}>0{i + 1}</span>
        <span className="uppercase font-light">{p.kind}</span>
        <h3 className="uppercase font-medium" style={{ fontSize: 'clamp(1rem,2.2vw,2.1rem)' }}>{p.name}</h3>
        <LiveProjectButton />
      </div>
      <div className="flex gap-3 md:gap-4">
        <div className="w-[40%] flex flex-col gap-3 md:gap-4">
          <img src={a} alt={`${p.name} preview 1`} loading="lazy" className={`w-full object-cover ${R}`} style={{ height: 'clamp(130px,16vw,230px)' }} />
          <img src={b} alt={`${p.name} preview 2`} loading="lazy" className={`w-full object-cover ${R}`} style={{ height: 'clamp(160px,22vw,340px)' }} />
        </div>
        <div className="w-[60%] relative"><img src={c} alt={`${p.name} preview 3`} loading="lazy" className={`absolute inset-0 w-full h-full object-cover ${R}`} /></div>
      </div>
    </motion.article>
  </div>;
}

function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return <section id="projects" className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 py-20">
    <FadeIn y={40}><h2 className={`hero-heading ${H2} mb-16`} style={BIG}>Project</h2></FadeIn>
    <div ref={ref}>{PROJECTS.map((p, i) => <Card key={p.name} p={p} i={i} progress={scrollYProgress} />)}</div>
  </section>;
}

export default function App() {
  return <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
    <Hero /><Marquee /><About /><Services /><Projects /><div id="contact" />
  </main>;
}
