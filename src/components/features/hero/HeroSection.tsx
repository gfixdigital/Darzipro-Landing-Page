import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { ArrowRight, Play, Scissors, Sparkles, Store, Smartphone } from 'lucide-react';

interface HeroSectionProps {
  onCtaClick: () => void;
  onDemoClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCtaClick, onDemoClick }) => {
  return (
    <section id="hero" className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32 bg-slate-50">
      {/* Decorative background grid and blurs */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70" />
      
      <div className="absolute top-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-primary-200/30 blur-3xl" />
      <div className="absolute top-1/3 left-1/4 -z-10 h-96 w-96 rounded-full bg-slate-200/40 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 md:space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="amber" className="flex items-center gap-1.5 px-3 py-1 bg-primary-50 text-primary-800 border border-primary-200/50">
                <Sparkles className="w-3.5 h-3.5 text-primary-600 animate-pulse" />
                <span>Premium Multi-Shop Tailoring SaaS</span>
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.1] md:leading-[1.08]"
            >
              The Bespoke <br />
              <span className="bg-gradient-to-r from-primary-600 via-primary-700 to-slate-900 bg-clip-text text-transparent">
                Operating System
              </span> <br />
              for Modern Tailors
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-slate-600 max-w-xl font-normal leading-relaxed"
            >
              Digitize customer measurements, automate order lifecycles, and streamline multi-shop billing. All-in-one elegant software built in Flutter for lightning-fast multi-device synchronization.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Button
                id="hero-cta-waitlist"
                variant="primary"
                size="lg"
                onClick={onCtaClick}
                className="w-full sm:w-auto text-center"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Join the Waitlist
              </Button>
              <Button
                id="hero-cta-demo"
                variant="outline"
                size="lg"
                onClick={onDemoClick}
                className="w-full sm:w-auto text-center group"
                leftIcon={<Play className="w-4 h-4 text-primary-600 fill-primary-600 group-hover:scale-110 transition-transform" />}
              >
                Try Live Demo
              </Button>
            </motion.div>

            {/* Micro Feature Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-4 w-full border-t border-slate-200/50"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-sm md:text-base">
                  <Scissors className="w-4 h-4 text-primary-600" />
                  <span>Unlimited Books</span>
                </div>
                <span className="text-xs text-slate-500">Infinite measurement records</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-sm md:text-base">
                  <Store className="w-4 h-4 text-primary-600" />
                  <span>Multi-Shop</span>
                </div>
                <span className="text-xs text-slate-500">Centralized brand control</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-sm md:text-base">
                  <Smartphone className="w-4 h-4 text-primary-600" />
                  <span>Offline Ready</span>
                </div>
                <span className="text-xs text-slate-500">Never lose data on the go</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Visual Mockup */}
          <div className="lg:col-span-5 relative w-full flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100, delay: 0.2 }}
              className="relative w-full max-w-[420px] aspect-[9/18] bg-slate-950 rounded-[44px] p-3 shadow-2xl shadow-slate-900/40 border-4 border-slate-800"
            >
              {/* Phone Speaker/Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-slate-800 rounded-b-2xl z-20 flex items-center justify-center">
                <div className="h-1.5 w-12 bg-slate-700 rounded-full mb-1" />
              </div>

              {/* In-app Simulator Preview (Beautifully Styled) */}
              <div className="relative w-full h-full bg-slate-900 rounded-[36px] overflow-hidden flex flex-col text-left">
                {/* Simulated Header */}
                <div className="pt-8 px-5 pb-4 bg-slate-950/80 border-b border-slate-800/40 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-primary-500 font-bold tracking-wider uppercase block">Branch A - Flagship</span>
                    <h4 className="text-sm font-bold text-slate-100 flex items-center gap-1">
                      <span>Darzi Pro</span>
                      <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-1 py-0.5 rounded">v1.2</span>
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[11px] font-mono text-slate-400">Online</span>
                  </div>
                </div>

                {/* Simulated Content Area */}
                <div className="p-4 space-y-4 flex-1 overflow-hidden select-none">
                  
                  {/* Shop Stat Card */}
                  <div className="bg-slate-800/60 p-3 rounded-2xl border border-slate-700/30">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Today's Revenue</span>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-xl font-extrabold text-primary-400 font-mono">$1,240.00</span>
                      <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-full">+14.2%</span>
                    </div>
                  </div>

                  {/* Customer Measurement Row */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-semibold tracking-wide block uppercase">Active Orders</span>
                    <div className="bg-slate-800/40 p-3 rounded-2xl border border-slate-800/80 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-slate-100 block">Sherwani Suit</span>
                        <span className="text-[10px] text-slate-400 font-mono">ID: #DP-8910 (Arjun K.)</span>
                      </div>
                      <span className="text-[10px] font-bold bg-primary-500/20 text-primary-300 px-2 py-1 rounded-full border border-primary-500/20">Stitching</span>
                    </div>
                    <div className="bg-slate-800/40 p-3 rounded-2xl border border-slate-800/80 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-slate-100 block">Bespoke 3-Piece Tux</span>
                        <span className="text-[10px] text-slate-400 font-mono">ID: #DP-8911 (David S.)</span>
                      </div>
                      <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded-full border border-emerald-500/20">Ready</span>
                    </div>
                  </div>

                  {/* Mini Measurement Chart preview */}
                  <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-primary-500 font-bold">Measurement Book</span>
                      <span className="text-[9px] font-mono text-slate-400">Alexander W.</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
                      <div className="bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                        <span className="text-[9px] text-slate-500 block">Chest</span>
                        <span className="text-xs font-bold text-slate-200">42.5"</span>
                      </div>
                      <div className="bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                        <span className="text-[9px] text-slate-500 block">Waist</span>
                        <span className="text-xs font-bold text-slate-200">38.0"</span>
                      </div>
                      <div className="bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                        <span className="text-[9px] text-slate-500 block">Length</span>
                        <span className="text-xs font-bold text-slate-200">32.0"</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Simulated Bottom Navigation */}
                <div className="h-16 border-t border-slate-800 bg-slate-950 px-6 flex items-center justify-between">
                  <div className="flex flex-col items-center gap-0.5 text-primary-500">
                    <Scissors className="w-4 h-4" />
                    <span className="text-[9px] font-bold">Workroom</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 text-slate-500">
                    <Store className="w-4 h-4" />
                    <span className="text-[9px] font-bold">Shops</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 text-slate-500">
                    <Smartphone className="w-4 h-4" />
                    <span className="text-[9px] font-bold">Clients</span>
                  </div>
                </div>
              </div>

              {/* Highlight Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -right-8 bottom-1/4 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 select-none"
              >
                <div className="bg-primary-100 p-2 rounded-xl">
                  <Store className="w-5 h-5 text-primary-700" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase">Multi-shop syncing</span>
                  <span className="text-xs font-bold text-slate-800 block">Realtime Flutter Hub</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
