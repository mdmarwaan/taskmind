// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/pages/Landing.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React, { useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, Brain, Layout, Activity, BarChart3, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Landing = () => {
  const navigate = useNavigate();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f0f16] text-gray-900 dark:text-white font-sans overflow-x-hidden selection:bg-primary/30">
      
      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 glass-light dark:glass border-b border-white/10 px-6 py-4 flex justify-between items-center rounded-none">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white shadow-lg">TM</div>
          <span className="font-bold text-xl tracking-tight">TaskMind</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
           <a href="#features" className="hover:text-primary transition-colors">Features</a>
           <a href="#how-it-works" className="hover:text-primary transition-colors">How it works</a>
        </nav>
        <Button onClick={() => navigate('/dashboard')} variant="primary" size="sm">
          Open App
        </Button>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 opacity-40">
           <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/40 rounded-full mix-blend-screen filter blur-[100px] animate-pulse-glow" />
           <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/40 rounded-full mix-blend-screen filter blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s'}} />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Sparkles size={16} /> AI-Powered Task Management
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
               Your tasks, <br className="hidden md:block" />
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-gradient-shift bg-[length:200%_auto]">
                  intelligently ordered.
               </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              TaskMind analyzes deadlines, priorities, and your work patterns to automatically build the perfect queue. Stop deciding what to do and start executing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={() => navigate('/dashboard')} size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-semibold rounded-2xl">
                Get Started Free <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })} size="lg" variant="ghost" className="w-full sm:w-auto h-14 px-8 text-lg font-semibold rounded-2xl">
                View Demo
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating Cards Parallax */}
        <div className="absolute inset-0 pointer-events-none z-0 hidden lg:block">
           <motion.div style={{ x: useTransform(mouseX, [-500, 500], [-30, 30]), y: useTransform(mouseY, [-500, 500], [-30, 30]) }} className="absolute top-1/4 left-16">
             <div className="glass p-4 rounded-xl shadow-2xl bg-white/5 border border-white/10 w-64 transform -rotate-6">
               <div className="w-1/3 h-2 bg-primary/50 rounded mb-4" />
               <div className="w-3/4 h-3 bg-white/20 rounded mb-2" />
               <div className="w-1/2 h-3 bg-white/20 rounded mb-4" />
               <div className="flex justify-between items-center"><div className="w-6 h-6 rounded-full bg-secondary/30" /><div className="text-xs text-primary font-bold">✨ Score 98</div></div>
             </div>
           </motion.div>
           <motion.div style={{ x: useTransform(mouseX, [-500, 500], [40, -40]), y: useTransform(mouseY, [-500, 500], [40, -40]) }} className="absolute bottom-1/3 right-16">
             <div className="glass p-4 rounded-xl shadow-2xl bg-white/5 border border-white/10 w-72 transform rotate-3">
               <div className="flex items-center gap-2 mb-3"><div className="w-2 h-2 rounded-full bg-danger" /><div className="w-1/2 h-2 bg-gray-500/50 rounded" /></div>
               <div className="w-full h-3 bg-white/20 rounded mb-2" />
               <div className="w-5/6 h-3 bg-white/20 rounded" />
             </div>
           </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to ship faster</h2>
            <p className="text-gray-500 max-w-xl mx-auto">A complete suite of tools designed to remove friction from your workflow.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: "AI Prioritization", desc: "Our engine constantly re-evaluates your queue based on urgency and impact." },
              { icon: Layout, title: "Drag & Drop Kanban", desc: "Visually organize work with silky-smooth column transitions." },
              { icon: BarChart3, title: "Deep Analytics", desc: "Understand your velocity, bottlenecks, and productivity trends." },
              { icon: Clock, title: "Smart Deadlines", desc: "Never miss a due date. Get proactive alerts before things slip." },
              { icon: Zap, title: "Micro-interactions", desc: "A UI that feels alive. Every action is rewarded with satisfying feedback." },
              { icon: Activity, title: "Dark Mode Native", desc: "Beautifully crafted themes that respect your eyes during late-night coding." }
            ].map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5, scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-light dark:glass p-8 rounded-3xl"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <f.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 px-6 bg-white/5 dark:bg-black/20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">How TaskMind works</h2>
          <div className="flex flex-col md:flex-row gap-8 justify-between relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-secondary -translate-y-1/2 opacity-30 z-0" />
            
            {[
              { step: 1, title: "Add Tasks", desc: "Dump your brain. Just title, estimate, and go." },
              { step: 2, title: "Set Priority", desc: "Quickly label critical bugs vs standard features." },
              { step: 3, title: "AI Optimizes", desc: "The engine scores and ranks everything automatically." },
              { step: 4, title: "Track Progress", desc: "Check items off and watch your stats grow." }
            ].map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, type: "spring" }}
                className="relative z-10 flex flex-col items-center text-center p-6 glass rounded-2xl md:bg-transparent md:border-none md:shadow-none bg-surface/50 max-w-xs mx-auto"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-white shadow-xl shadow-primary/20 mb-6 border-4 border-gray-50 dark:border-[#0f0f16]">
                  {s.step}
                </div>
                <h4 className="text-xl font-semibold mb-2">{s.title}</h4>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-gray-200 dark:border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center font-bold text-xs text-white">TM</div>
            <span className="font-bold tracking-tight">TaskMind</span>
          </div>
          <p className="text-sm text-gray-500">© 2026 TaskMind Inc. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
