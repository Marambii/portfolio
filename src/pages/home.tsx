import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GridScan } from '../components/gridscan';
import TrueFocus from '../components/truefocus';
import RotatingText from '../components/rotatingtext';
import { Github, Linkedin, Mail, ArrowUpRight, Cpu, Layers, HardDrive } from 'lucide-react';

export default function Home() {
  // 0 = Hero Section, 1 = About Section
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    let touchStart = 0;

    const handleNavigation = (direction: 'down' | 'up') => {
      if (isAnimating) return;
      
      if (direction === 'down' && activeStage === 0) {
        setIsAnimating(true);
        setActiveStage(1);
        setTimeout(() => setIsAnimating(false), 800); // Cooldown matches transitions
      } else if (direction === 'up' && activeStage === 1) {
        setIsAnimating(true);
        setActiveStage(0);
        setTimeout(() => setIsAnimating(false), 800);
      }
    };

    // Intercept hardware mouse wheel actions
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY > 10) handleNavigation('down');
      if (e.deltaY < -10) handleNavigation('up');
    };

    // Intercept hardware mobile touch gestures
    const handleTouchStart = (e: TouchEvent) => {
      touchStart = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStart) return;
      const touchEnd = e.touches[0].clientY;
      const diff = touchStart - touchEnd;

      if (diff > 40) handleNavigation('down');
      if (diff < -40) handleNavigation('up');
    };

    // Attach strict window locking listeners
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [activeStage, isAnimating]);

  return (
    // Hard lock on viewport dimensions to completely eliminate scrollbars/gaps
    <div className="fixed inset-0 w-full h-screen bg-[#070b14] text-slate-100 font-sans select-none overflow-hidden">
      
      {/* 1. WebGL Background Stage Component */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <GridScan
          scrollProgress={activeStage === 1 ? 1 : 0} // Snaps matrix acceleration uniforms on stage switch
          sensitivity={0.85}
          lineThickness={1.1}
          linesColor="#17223b"
          gridScale={activeStage === 1 ? 0.04 : 0.07} // Compresses grid scale dynamically inside the shader
          scanColor="#60a5fa"
          scanOpacity={0.35}
          enablePost={true}
          bloomIntensity={0.6}
          chromaticAberration={0.001}
          noiseIntensity={0.01}
          lineJitter={0.12}
          scanGlow={0.4}
          scanSoftness={1.5}
          enableWebcam={false}
          showPreview={false}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-500/5 rounded-full blur-[180px]" />
      </div>

      {/* 2. Top Banner Header Navigation */}
      <header className="absolute top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center backdrop-blur-md bg-[#070b14]/40 border-b border-slate-800/40">
        <div className="font-mono text-xs tracking-widest text-slate-400 font-bold">BM // INDEX</div>
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-400">
          <button onClick={() => setActiveStage(0)} className={`transition-colors cursor-pointer ${activeStage === 0 ? 'text-blue-300' : 'hover:text-blue-300'}`}>Home</button>
          <button onClick={() => setActiveStage(1)} className={`transition-colors cursor-pointer ${activeStage === 1 ? 'text-blue-300' : 'hover:text-blue-300'}`}>About</button>
        </nav>
        <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider border border-blue-400/20 rounded-full bg-blue-500/5 text-blue-300">
          ● Matrix Sync Active
        </div>
      </header>

      {/* 3. Immersive Content Layer Stage */}
      <div className="relative max-w-6xl mx-auto h-full px-6 md:px-12 flex items-center justify-center">
        <AnimatePresence mode="wait">
          
          {/* LAYOUT STAGE 0: HERO DASHBOARD */}
          {activeStage === 0 && (
            <motion.div
              key="hero-panel"
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -40 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute space-y-6 max-w-3xl flex flex-col items-start text-left pointer-events-auto"
            >
              <div className="inline-flex items-center space-x-2 bg-slate-900/40 border border-slate-800/60 px-3 py-1 rounded-full backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">Portfolio Matrix v4.0</span>
              </div>

              <div className="space-y-3 flex flex-col items-start text-left w-full">
                <h1 className="text-xl md:text-2xl font-mono text-slate-400 font-light tracking-wide">Hello, World! My name is</h1>
                <div className="py-1 -ml-2">
                  <TrueFocus sentence="Baruch Marambi." manualMode={false} blurAmount={4} borderColor="#93c5fd" glowColor="rgba(147, 197, 253, 0.3)" animationDuration={0.6} pauseBetweenAnimations={1.5} />
                </div>
                <div className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white flex flex-wrap items-center gap-x-3 pt-1">
                  <span className="text-slate-300 font-light">I build</span>
                  <RotatingText
                    texts={['Seamless React Frontends', 'High-Performance Pipelines', 'Interactive Graphics Modules', 'Intelligent Web Infrastructure']}
                    mainClassName="text-blue-300 overflow-hidden justify-start font-black drop-shadow-[0_0_25px_rgba(147,197,253,0.15)]"
                    rotationInterval={2500}
                  />
                </div>
              </div>

              <p className="text-base md:text-lg text-slate-400 max-w-xl font-light leading-relaxed pt-1">
                Architecture specialist balancing high-performance computing pipelines with premium interactive graphics interfaces. Focused on reactive, robust web deployment.
              </p>

              <div className="pt-4">
                <button 
                  onClick={() => setActiveStage(1)}
                  className="group px-6 py-3 rounded-xl bg-blue-400 text-[#070b14] font-semibold text-sm flex items-center gap-2 hover:bg-blue-300 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 cursor-pointer shadow-md shadow-blue-400/5"
                >
                  Scroll Down or Click to Proceed
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
                </button>
              </div>
            </motion.div>
          )}

          {/* LAYOUT STAGE 1: PROFILE INTERFACE */}
          {activeStage === 1 && (
            <motion.div
              key="about-panel"
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 30 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left pointer-events-auto"
            >
              <div className="md:col-span-7 space-y-6">
                <div className="font-mono text-xs tracking-widest text-blue-400 uppercase font-bold">// PROFILE DIAGNOSTICS</div>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Engineering with <span className="text-blue-300 font-black">Mathematical Rigor</span> and Visual Flairs.
                </h2>
                <div className="w-20 h-[1px] bg-slate-800" />
                <p className="text-slate-400 font-light leading-relaxed text-base sm:text-lg">
                  I’m a computer science student and developer focused on engineering reliable full-stack applications. I enjoy optimizing low-level performance metrics, designing computer graphics render paths, and organizing clean data schemas.
                </p>
                <p className="text-slate-400 font-light leading-relaxed text-base sm:text-lg">
                  Whether implementing intelligent search routines or structuring database logic, my focus remains centered on writing testable, robust software modules.
                </p>
              </div>

              <div className="md:col-span-5 space-y-4">
                <div className="bg-slate-950/50 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-md space-y-4 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
                  <div className="font-mono text-[10px] text-slate-500 tracking-widest uppercase">SYSTEM CORE CAPABILITIES</div>
                  <div className="flex items-start gap-3">
                    <Cpu className="w-5 h-5 text-blue-300 mt-1 shrink-0" />
                    <div>
                      <h4 className="font-medium text-sm text-white">Full-Stack Frameworks</h4>
                      <p className="text-xs text-slate-400 font-light mt-0.5">React, TypeScript, Node.js, Python, Supabase, Tailwind</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Layers className="w-5 h-5 text-blue-300 mt-1 shrink-0" />
                    <div>
                      <h4 className="font-medium text-sm text-white">Graphics & Math Simulators</h4>
                      <p className="text-xs text-slate-400 font-light mt-0.5">OpenGL Architecture, C++, Rendering Pipelines, Agent Algorithms</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <HardDrive className="w-5 h-5 text-blue-300 mt-1 shrink-0" />
                    <div>
                      <h4 className="font-medium text-sm text-white">Infrastructure & QA Testing</h4>
                      <p className="text-xs text-slate-400 font-light mt-0.5">Docker Containerization, Git CI/CD, Automated Integration Testing</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* 4. Peripheral Utilities Footer */}
      <footer className="absolute bottom-0 left-0 w-full px-6 py-6 md:px-12 flex justify-between items-end pointer-events-none z-50">
        <div className="flex space-x-3 pointer-events-auto">
          <a href="#" className="p-2.5 rounded-lg bg-slate-900/40 border border-slate-800/60 text-slate-400 hover:text-blue-300 hover:bg-slate-800/40 transition-all duration-200"><Github className="w-4 h-4" /></a>
          <a href="#" className="p-2.5 rounded-lg bg-slate-900/40 border border-slate-800/60 text-slate-400 hover:text-blue-300 hover:bg-slate-800/40 transition-all duration-200"><Linkedin className="w-4 h-4" /></a>
          <a href="#" className="p-2.5 rounded-lg bg-slate-900/40 border border-slate-800/60 text-slate-400 hover:text-blue-300 hover:bg-slate-800/40 transition-all duration-200"><Mail className="w-4 h-4" /></a>
        </div>
        <div className="hidden md:block font-mono text-[9px] tracking-widest text-slate-600 text-right uppercase leading-loose">
          STAGE // {activeStage === 0 ? 'MATRIX_HERO' : 'MATRIX_ABOUT'} <br />
          VIEWPORT // HARD_LOCKED
        </div>
      </footer>

    </div>
  );
}