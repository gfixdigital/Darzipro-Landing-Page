import React from 'react';
import { Card, CardBody } from '../../common/Card';
import { Badge } from '../../common/Badge';
import { Testimonial } from '../../../types';
import { Star, MessageSquare, Quote, ArrowUpRight } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 't-1',
      name: 'Bashir Ahmad',
      role: 'Master Designer & Owner',
      shopName: 'Ahmad Bespoke Sherwanis',
      location: 'Lahore, Pakistan',
      quote: 'My tailoring business has been running on registers for 35 years. Shifting to Darzi Pro was the best decision I ever made. Now, my cutters look at their tablets instead of hunting for paper books. It saved us from 3 wrong stitches this month alone!',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop',
      rating: 5,
      statsImprovement: '0 Sizing Errors'
    },
    {
      id: 't-2',
      name: 'Meera Johar',
      role: 'Creative Director & Founder',
      shopName: 'Johar London Bridal',
      location: 'Mayfair, London',
      quote: 'With three premium boutiques, keeping measurements standardized was a nightmare. Darzi Pro gives us a central hub. If a bride gets measured in Mayfair, our master stitcher in our central workshop accesses her sizes instantly. Truly revolutionized our operations.',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop',
      rating: 5,
      statsImprovement: '3 Shops Synced'
    },
    {
      id: 't-3',
      name: 'Carlos Rivera',
      role: 'Head Tailor',
      shopName: 'Rivera Bespoke Suits',
      location: 'Miami, USA',
      quote: 'Automating the WhatsApp notifications has cut down our customer phone inquiries by nearly 80%. When we progress a tuxedo from stitching to ready, Darzi Pro sends a text. Customers pick up on time, and our cash flow has improved because balance dues are paid instantly.',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop',
      rating: 5,
      statsImprovement: '-80% Status Inquiries'
    }
  ];

  const globalStats = [
    { label: 'Sizing Errors Reduced', value: '99.4%' },
    { label: 'Time Saved on Admin/Billing', value: '12 hrs/wk' },
    { label: 'SMS/WhatsApp On-Time Delivery', value: '4.9/5' }
  ];

  return (
    <section id="testimonials-section" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 h-96 w-96 rounded-full bg-slate-200/50 blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge variant="amber" className="bg-primary-100 text-primary-800 border-primary-200/50">Customer Success</Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
            Trusted by Boutique Founders & Master Tailors Globally
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Read how digitalizing customer books and order lifecycles transformed operations for bespoke designers, wedding apparel boutiques, and franchise tailor houses.
          </p>
        </div>

        {/* Global Performance Statistics Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20 bg-slate-900 text-slate-100 p-8 rounded-3xl shadow-xl border border-slate-800">
          {globalStats.map((stat, idx) => (
            <div key={idx} className="space-y-1.5 text-center md:text-left border-b md:border-b-0 md:border-r border-slate-800 pb-5 md:pb-0 md:pr-6 last:border-0 last:pb-0 last:pr-0">
               <span className="text-[10px] text-primary-400 font-extrabold uppercase tracking-widest block">{stat.label}</span>
              <div className="flex items-baseline justify-center md:justify-start gap-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">{stat.value}</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <Card 
              id={`testimonial-card-${test.id}`}
              key={test.id} 
              variant="bordered" 
              className="bg-white border border-slate-100/80 shadow-md hover:border-slate-200/80 hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left relative"
            >
              <CardBody className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                
                {/* Floating Quote Icon */}
                <div className="absolute top-6 right-8 opacity-5 text-slate-900 pointer-events-none">
                  <Quote className="w-16 h-16 transform rotate-180" />
                </div>

                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary-500 text-primary-500" />
                    ))}
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic font-medium">
                    "{test.quote}"
                  </p>
                </div>

                {/* Profile Detail */}
                <div className="flex items-center gap-4 pt-6 border-t border-slate-100 mt-4">
                  <img
                    src={test.avatarUrl}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200 shadow-sm"
                  />
                  <div>
                    <span className="text-sm font-extrabold text-slate-950 block">{test.name}</span>
                    <span className="text-xs text-slate-500 block">{test.role}</span>
                    <span className="text-[10px] text-primary-700 font-bold font-mono mt-0.5 block">{test.shopName} ({test.location.split(',')[0]})</span>
                  </div>
                  
                  {/* Floating Metric Badge */}
                  {test.statsImprovement && (
                    <div className="ml-auto flex-shrink-0">
                      <Badge variant="green" className="bg-emerald-50 text-emerald-800 border-emerald-100 text-[10px] uppercase font-extrabold tracking-wide">
                        {test.statsImprovement}
                      </Badge>
                    </div>
                  )}
                </div>

              </CardBody>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
