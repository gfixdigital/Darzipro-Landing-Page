import React from 'react';
import { motion } from 'motion/react';
import { Card, CardBody } from '../../common/Card';
import { Badge } from '../../common/Badge';
import { 
  Scissors, 
  Store, 
  Bell, 
  TrendingUp, 
  Database, 
  Clock, 
  Sparkles, 
  Users, 
  Smartphone,
  ChevronRight
} from 'lucide-react';

interface FeatureItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  highlightText?: string;
  accentColor: string;
}

export const FeatureHighlights: React.FC = () => {
  const features: FeatureItem[] = [
    {
      id: 'f-1',
      icon: <Scissors className="w-6 h-6 text-primary-600" />,
      title: 'Digital Measurement Registry',
      description: 'Ditch the vulnerable physical paper registers ("Khatas"). Search clients instantly and record precise measurements for collars, chests, and sleeves. Track historic fit adjustments over time.',
      highlightText: 'Most Loved Feature',
      accentColor: 'indigo'
    },
    {
      id: 'f-2',
      icon: <Store className="w-6 h-6 text-indigo-600" />,
      title: 'Multi-Shop & Brand Franchise Hub',
      description: 'Manage multiple boutique or workshop branches from a unified master portal. Seamlessly switch branches, manage staff access levels, and analyze consolidated sales reports.',
      highlightText: 'SaaS Enterprise',
      accentColor: 'indigo'
    },
    {
      id: 'f-3',
      icon: <Clock className="w-6 h-6 text-emerald-600" />,
      title: 'Visual Order Workflow Status',
      description: 'Organize dress orders visually through milestones (Cutting, Stitching, Trial, Ready). Assign piece-rate wages and pinpoint bottlenecks before delivery deadlines are missed.',
      accentColor: 'emerald'
    },
    {
      id: 'f-4',
      icon: <Users className="w-6 h-6 text-rose-600" />,
      title: 'Karigar / Tailor Wage Ledger',
      description: 'Manage stitchers, designers, and cutters. Set standard piece-rates per design and calculate payouts instantly based on checked garments. Deduct staff advances with full transparency.',
      highlightText: 'Saves 5 Hours/Week',
      accentColor: 'rose'
    },
    {
      id: 'f-5',
      icon: <Bell className="w-6 h-6 text-sky-600" />,
      title: 'WhatsApp & SMS Auto-Notifications',
      description: 'Darzi Pro auto-sends SMS and WhatsApp alerts on progress milestones: "Your garment is starting cutting", "Ready for trial", or "Stitched & ready for collection." No awkward manual reminder calls.',
      accentColor: 'sky'
    },
    {
      id: 'f-6',
      icon: <Database className="w-6 h-6 text-purple-600" />,
      title: 'Robust Offline-First Core Sync',
      description: 'Basement workshops often have weak signals. Darzi Pro saves data locally on phones and tablets first, then silently synchronizes with Cloud Firestore when a connection is restored.',
      accentColor: 'purple'
    }
  ];

  // Container variants for staggered entrance
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 200, damping: 20 }
    }
  };

  return (
    <section id="features-section" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-20">
          <div className="lg:col-span-7 text-left space-y-4">
            <Badge variant="amber" className="bg-primary-100 text-primary-800 border-primary-200/50">System Capabilities</Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.1]">
              Engineered Specifically for the Master Tailor
            </h2>
          </div>
          <div className="lg:col-span-5 text-left">
            <p className="text-slate-600 text-base md:text-lg leading-relaxed font-normal">
              Most generic POS software fails in tailoring because bespoke garments require hundreds of unique measurements, partial advance payments, and complex multi-stage tailor workflows. Darzi Pro is built specifically to address these exact industry pain points.
            </p>
          </div>
        </div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feat) => (
            <motion.div key={feat.id} variants={itemVariants}>
              <Card 
                id={`feature-card-${feat.id}`}
                variant="bordered" 
                className="h-full bg-white border border-slate-100/80 shadow-sm hover:border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left"
              >
                <CardBody className="p-7 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Header: Icon & Badge */}
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-2xl bg-slate-50 border border-slate-100/50 flex items-center justify-center`}>
                        {feat.icon}
                      </div>
                      
                      {feat.highlightText && (
                        <Badge 
                          variant={feat.accentColor as any} 
                          className="text-[10px] uppercase font-extrabold"
                        >
                          {feat.highlightText}
                        </Badge>
                      )}
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="text-lg md:text-xl font-bold text-slate-950 tracking-tight">
                        {feat.title}
                      </h3>
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Subtle link indicator */}
                  <div className="pt-2 flex items-center gap-1 text-xs font-bold text-slate-800 group cursor-pointer hover:text-primary-700 transition-colors">
                    <span>Learn how it works</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Graphic: Paper Khatas vs Darzi Pro */}
        <div className="mt-24 bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm overflow-hidden relative">
          <div className="absolute top-0 right-0 h-40 w-40 bg-primary-200/20 rounded-full blur-2xl -z-10" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            <div className="lg:col-span-5 space-y-4">
              <Badge variant="rose" className="bg-rose-50 text-rose-800 border-rose-200/40 text-[10px] uppercase font-bold">Why Ditch Paper?</Badge>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
                Stop Losing Clients to Scattered Ledger Records
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                When customer measurements are stored in physical carbon-copy books, records get coffee-stained, pages tear, and they are impossible to search on busy weekends. If clients have to re-take their measurements every visit, they buy elsewhere.
              </p>
              <div className="flex items-center gap-3 text-sm font-bold text-slate-800">
                <span className="text-primary-700 font-extrabold text-xl font-mono">82%</span>
                <span className="text-slate-600 font-medium text-xs">of tailor shops report customer retention increases by storing sizing histories.</span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Paper Khata Card */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-rose-100 shadow-sm space-y-4 relative opacity-85">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">Traditional Paper Ledger</span>
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                </div>
                <ul className="space-y-2.5 text-slate-500 text-xs font-semibold">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">✕</span>
                    <span>Torn pages and fading ink lose customer sizes.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">✕</span>
                    <span>No backup—if the book gets wet, your shop shuts down.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">✕</span>
                    <span>Can only check measurements while standing inside the physical shop.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">✕</span>
                    <span>Manually typing status updates and calling clients wastes hours daily.</span>
                  </li>
                </ul>
              </div>

              {/* Darzi Pro Card */}
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary-400 uppercase tracking-wider">Darzi Pro Platform</span>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-emerald-400 font-mono">Syncing</span>
                  </div>
                </div>
                <ul className="space-y-2.5 text-slate-300 text-xs font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 font-bold">✓</span>
                    <span>Instant client search. Sizes retrieved in 1 second.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 font-bold">✓</span>
                    <span>Encrypted daily cloud backups. Never lose a single pixel.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 font-bold">✓</span>
                    <span>Check, edit, or share client sizes on tablet, web, or mobile.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 font-bold">✓</span>
                    <span>Automated SMS milestones keep customers updated hands-free.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
