import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Cpu, Layers, MonitorSmartphone, MousePointer2, Shield, Sparkles } from 'lucide-react';
import Cubes from '../components/Cubes';
import SplitText from '../components/SplitText';
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack';
import SpotlightCard from '../components/SpotlightCard';
import TrueFocus from '../components/TrueFocus';
import AnimatedContent from '../components/AnimatedContent';
import GlareHover from '../components/GlareHover';

const fadeUp = {
  initial: { y: 28, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: false, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
};

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div 
    initial={{ y: 20, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: false }}
    transition={{ delay }}
    className="h-full transition-transform hover:-translate-y-1"
  >
    <SpotlightCard
      className="group h-full rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl"
      spotlightColor="rgba(99, 102, 241, 0.16)"
    >
      <div className="relative z-10">
        <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-500 leading-relaxed">{desc}</p>
      </div>
    </SpotlightCard>
  </motion.div>
);

const MaterialFold = ({ compact = false }: { compact?: boolean }) => (
  <div className={`relative ${compact ? 'h-28 w-48' : 'h-72 w-96'} max-w-full`}>
    {[0, 1, 2, 3, 4].map((index) => (
      <motion.div
        key={index}
        initial={{ x: -18, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: false }}
        transition={{ delay: index * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-1/2 rounded-lg border border-white/60 bg-gradient-to-br from-indigo-200/55 via-cyan-100/40 to-slate-900/10 shadow-xl shadow-slate-300/20 backdrop-blur-sm"
        style={{
          width: compact ? 78 : 138,
          height: compact ? 92 : 188,
          left: `${index * (compact ? 30 : 54)}px`,
          transform: `translateY(-50%) skewY(-20deg)`,
          opacity: 0.9 - index * 0.08,
        }}
      />
    ))}
    <div className="absolute -left-5 top-2 h-24 w-px bg-slate-300/70" />
    <div className="absolute -left-4 top-1 text-[10px] font-bold uppercase tracking-[0.32em] text-slate-400">
      Live CMF
    </div>
  </div>
);

const ProofCard = ({ label, value, body }: { label: string; value: string; body: string }) => (
  <AnimatedContent
    distance={72}
    direction="vertical"
    reverse
    duration={1.25}
    ease="power2.out"
    initialOpacity={0}
    animateOpacity
    scale={0.96}
    threshold={0}
    delay={0.18}
    className="h-full"
  >
    <div className="h-full border-t border-slate-200 pt-6">
      <div className="text-xs font-bold uppercase tracking-[0.32em] text-indigo-500">{label}</div>
      <div className="mt-4 text-4xl font-black tracking-tight text-slate-950">{value}</div>
      <p className="mt-4 text-sm leading-7 text-slate-500">{body}</p>
    </div>
  </AnimatedContent>
);

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[760px] pt-32 pb-24 px-6 flex items-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto opacity-35 md:opacity-45">
          <Cubes
            gridSize={10}
            gridRows={4}
            maxAngle={35}
            radius={4}
            borderStyle="2px solid rgba(255,255,255,0.8)"
            faceColor="#141827"
            rippleColor="#4ECDC4"
            rippleSpeed={1.6}
            cellGap={10}
            cubeEdgeSize={75}
            faceRadius="17px"
            shadow="0 22px 40px rgba(15, 23, 42, 0.18)"
            autoAnimate
            rippleOnClick
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-slate-50/75 to-slate-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative z-10 pointer-events-none">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight mb-8"
          >
            Visualize <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">CMF</span> <br />
            in Real-Time.
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            The ultimate playground for industrial designers. Prototype colors, 
            textures, and finishes with physically accurate PBR rendering.
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center pointer-events-auto"
          >
            <SpotlightCard
              className="rounded-2xl bg-slate-900 shadow-xl shadow-indigo-200 transition-transform duration-300 hover:scale-105"
              spotlightColor="rgba(78, 205, 196, 0.38)"
            >
              <Link to="/studio" className="relative z-10 flex items-center gap-2 px-8 py-4 font-bold text-white transition-colors hover:text-cyan-50">
                Open Studio <ArrowRight size={20} />
              </Link>
            </SpotlightCard>
          </motion.div>
        </div>

      </section>

      <section className="relative overflow-hidden bg-slate-950 px-6 py-32 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(79,70,229,0.28),transparent_34%),radial-gradient(circle_at_86%_64%,rgba(78,205,196,0.18),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div {...fadeUp} className="flex justify-center lg:justify-start">
            <MaterialFold />
          </motion.div>

          <motion.div {...fadeUp}>
            <div className="text-xs font-bold uppercase tracking-[0.42em] text-cyan-200">At a Glance</div>
            <SplitText
              tag="h2"
              text="Preview CMF decisions before the workflow slows down."
              className="mt-6 max-w-3xl font-serif text-5xl font-normal leading-[0.95] tracking-normal md:text-7xl"
              delay={18}
              duration={1}
              ease="back.inOut(2)"
              from={{ opacity: 0, y: 46, scaleY: 1.6, scaleX: 0.82 }}
              to={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
              threshold={0.02}
              rootMargin="80px"
              textAlign="left"
            />
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              ChromaForm gives industrial designers a fast visual language for comparing mainstream color,
              material, and finish directions without opening a modeling tool or waiting on render hardware.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden px-6 py-32">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(248,250,252,1),rgba(255,255,255,0.82),rgba(248,250,252,1))]" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-bold uppercase tracking-[0.42em] text-slate-400">The Bottom Line</div>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              Explore credible CMF looks on ordinary laptops and phones, so early design reviews can move
              from verbal guesses to shared visual decisions.
            </p>
          </motion.div>

          <div className="mx-auto mt-8 max-w-5xl">
            <ScrollStack
              useWindowScroll
              itemDistance={82}
              itemScale={0.035}
              itemStackDistance={96}
              stackPosition="18%"
              scaleEndPosition="8%"
              baseScale={0.84}
              rotationAmount={0}
              blurAmount={0}
            >
              {[
                {
                  title: 'No Models',
                  body: 'Preview CMF direction without building geometry first.',
                },
                {
                  title: 'No Render Queue',
                  body: 'Make finish decisions without waiting for offline rendering.',
                },
                {
                  title: 'No Workstation Required',
                  body: 'Use ordinary laptops and mobile devices to align on CMF intent.',
                },
              ].map((card) => (
                <ScrollStackItem
                  key={card.title}
                  itemClassName="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-indigo-50/80 p-10 text-slate-950 shadow-2xl shadow-slate-300/45"
                >
                  <div className="flex h-full min-h-72 items-start justify-center pt-1 text-center">
                    <div className="max-w-3xl">
                      <h2 data-stack-title className="whitespace-nowrap font-serif text-[clamp(1.9rem,7.5vw,3.75rem)] font-normal leading-none tracking-normal">
                        {card.title}
                      </h2>
                      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">{card.body}</p>
                    </div>
                  </div>
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-3">
            <ProofCard
              label="01"
              value="Instant"
              body="Switch between mainstream finishes and see the visual consequence immediately."
            />
            <ProofCard
              label="02"
              value="Accessible"
              body="Use the preview experience on everyday machines instead of reserving high-end render setups."
            />
            <ProofCard
              label="03"
              value="Focused"
              body="Stay in CMF exploration instead of managing meshes, lights, cameras, and render settings."
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div {...fadeUp}>
            <div className="text-xs font-bold uppercase tracking-[0.42em] text-indigo-500">How It Flows</div>
            <SplitText
              tag="h2"
              text="From material intent to visual confidence in minutes."
              className="mt-6 font-serif text-4xl font-normal leading-tight tracking-normal text-slate-950 md:text-6xl"
              delay={20}
              duration={1}
              ease="back.inOut(2)"
              from={{ opacity: 0, y: 42, scaleY: 1.5, scaleX: 0.84 }}
              to={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
              threshold={0.02}
              rootMargin="80px"
              textAlign="left"
            />
            <p className="mt-6 text-lg leading-8 text-slate-600">
              The homepage keeps the promise simple: choose a CMF direction, preview it in real time,
              and share a clear visual reference before committing to deeper 3D work.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              {
                icon: Sparkles,
                title: 'Browse mainstream CMF looks',
                body: 'Start from familiar finishes instead of a blank material graph.',
              },
              {
                icon: MousePointer2,
                title: 'Tune by eye',
                body: 'Adjust color, roughness, metalness, and finish feel with immediate feedback.',
              },
              {
                icon: MonitorSmartphone,
                title: 'Review anywhere',
                body: 'Preview on phones, laptops, and shared screens without heavy local rendering.',
              },
              {
                icon: Cpu,
                title: 'Save heavy 3D for later',
                body: 'Use ChromaForm to narrow the direction before detailed modeling begins.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false, margin: '-60px' }}
                transition={{ delay: index * 0.08, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="transition-transform duration-300 hover:-translate-y-1"
              >
                <SpotlightCard
                  className="group min-h-60 rounded-lg border border-slate-200 bg-slate-50 p-7 transition-all duration-300 hover:border-indigo-200 hover:bg-white hover:shadow-2xl hover:shadow-indigo-100/60"
                  spotlightColor="rgba(99, 102, 241, 0.16)"
                >
                  <div className="relative z-10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                      <item.icon size={22} />
                    </div>
                    <h3 className="mt-8 text-2xl font-black tracking-tight text-slate-950">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-500">{item.body}</p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-100 px-6 py-32">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div {...fadeUp}>
            <div className="text-xs font-bold uppercase tracking-[0.42em] text-slate-400">In Studio</div>
            <h2 className="mt-6 font-serif text-5xl font-normal leading-none tracking-normal text-slate-950 md:text-7xl">
              Make CMF reviews{' '}
              <TrueFocus
                sentence="feel lightweight"
                manualMode
                blurAmount={2.5}
                borderColor="#6366f1"
                glowColor="rgba(99, 102, 241, 0.35)"
                animationDuration={0.6}
                pauseBetweenAnimations={1.1}
              />
              .
            </h2>
          </motion.div>

          <motion.div {...fadeUp} className="relative">
            <div className="rounded-lg border border-white/80 bg-white/70 p-8 shadow-2xl shadow-slate-300/60 backdrop-blur-xl">
              <div className="grid grid-cols-3 gap-3">
                {['Glossy', 'Matte', 'Metallic', 'Glass', 'Soft touch', 'Anodized'].map((finish) => (
                  <GlareHover
                    key={finish}
                    width="100%"
                    height="auto"
                    background="rgb(248 250 252)"
                    borderRadius="0.5rem"
                    borderColor="rgb(226 232 240)"
                    glareColor="#ffffff"
                    glareOpacity={0.58}
                    glareAngle={-30}
                    glareSize={260}
                    transitionDuration={900}
                    className="min-h-[52px] p-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500"
                  >
                    <div className="relative z-10">{finish}</div>
                  </GlareHover>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {['Texture', 'Hue Shift', 'Surface'].map((finish) => (
                  <GlareHover
                    key={finish}
                    width="100%"
                    height="auto"
                    background="rgb(248 250 252)"
                    borderRadius="0.5rem"
                    borderColor="rgb(226 232 240)"
                    glareColor="#ffffff"
                    glareOpacity={0.58}
                    glareAngle={-30}
                    glareSize={260}
                    transitionDuration={900}
                    className="min-h-[52px] p-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500"
                  >
                    <div className="relative z-10">{finish}</div>
                  </GlareHover>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Layers}
            title="PBR Materials"
            desc="Simulate real-world light interaction with roughness, metalness, and clearcoat properties."
            delay={0.1}
          />
          <FeatureCard 
            icon={MousePointer2}
            title="Interactive Studio"
            desc="Intuitive controls designed for designers. Adjust properties and see instant results."
            delay={0.2}
          />
          <FeatureCard 
            icon={Shield}
            title="Design Specs"
            desc="Export your material configurations as production-ready specifications for manufacturers."
            delay={0.3}
          />
        </div>
      </section>

      <footer className="py-12 border-t border-slate-200 text-center text-slate-500 text-sm">
        <p>© 2025 ChromaForm Engine. Built for the future of design.</p>
      </footer>
    </div>
  );
};
