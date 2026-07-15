import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardBody } from '../../common/Card';
import { Badge } from '../../common/Badge';
import { Button } from '../../common/Button';
import { ShopType, WaitlistSignup } from '../../../types';
import { 
  Users, 
  Mail, 
  Smartphone, 
  Store, 
  Check, 
  Sparkles, 
  Settings, 
  User, 
  Award, 
  Flame 
} from 'lucide-react';

interface WaitlistSectionProps {
  onSignupSuccess: (newSignup: WaitlistSignup) => void;
  onToggleAdmin: () => void;
  signupsCount: number;
}

export const WaitlistSection: React.FC<WaitlistSectionProps> = ({
  onSignupSuccess,
  onToggleAdmin,
  signupsCount
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shopName, setShopName] = useState('');
  const [shopType, setShopType] = useState<ShopType>(ShopType.BESPOKE);
  const [employeesCount, setEmployeesCount] = useState('1-3 Staff');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name || !email || !phone || !shopName) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate network latency
    setTimeout(() => {
      const newSignup: WaitlistSignup = {
        id: `waitlist-${Date.now()}`,
        name,
        email,
        phone,
        shopName,
        shopType,
        employeesCount,
        createdAt: new Date().toISOString()
      };

      onSignupSuccess(newSignup);
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setShopName('');
    }, 1200);
  };

  return (
    <section id="waitlist-section" className="py-24 bg-slate-900 text-slate-100 relative overflow-hidden">
      {/* Background radial overlay */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_120%,#4f46e522,transparent_80%)]" />
      <div className="absolute top-1/4 right-10 -z-10 h-80 w-80 rounded-full bg-primary-500/5 blur-3xl" />
      <div className="absolute bottom-1/4 left-10 -z-10 h-80 w-80 rounded-full bg-slate-500/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Pitch Left column */}
          <div className="lg:col-span-6 text-left space-y-6 md:space-y-8">
            <Badge variant="amber" className="bg-primary-500/20 text-primary-300 border-primary-500/20">
              Get Early Access Today
            </Badge>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
              Secure Your Shop’s Seat <br />
              for the Flutter Release
            </h2>
            
            <p className="text-slate-400 text-base md:text-lg leading-relaxed">
              We are finalizing the beta build of the Darzi Pro Flutter mobile app (supporting iOS, Android, and Web synchronization). Join over <span className="text-primary-400 font-extrabold">{signupsCount + 87} tailor shop owners</span> on our global waitlist to receive priority onboarding, premium launch discounts, and free lifetime updates for your first shop.
            </p>

            {/* Bullet list of early access perks */}
            <div className="space-y-4 pt-2">
              <div className="flex gap-3.5 items-start">
                <div className="h-6 w-6 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-sm font-extrabold text-slate-200 block">50% Lifetime Discount</span>
                  <span className="text-xs text-slate-400">Lock in your initial shop subscription price at half the standard rate.</span>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="h-6 w-6 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Flame className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-sm font-extrabold text-slate-200 block">Priority Onboarding Assistant</span>
                  <span className="text-xs text-slate-400">Our customer team will manually migrate your existing paper registers to your digital database.</span>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="h-6 w-6 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-sm font-extrabold text-slate-200 block">Beta Workroom Access</span>
                  <span className="text-xs text-slate-400">Join our private slack feedback channel to suggest features and shape the product's future.</span>
                </div>
              </div>
            </div>

            {/* Secret Admin Panel Link */}
            <div className="pt-4 border-t border-slate-800 flex items-center gap-2">
              <Settings className="w-4 h-4 text-slate-500" />
              <span className="text-xs text-slate-500 font-medium">Demonstration mode:</span>
              <button
                id="btn-admin-console-toggle"
                onClick={onToggleAdmin}
                className="text-xs font-bold text-primary-400 hover:text-primary-300 transition-colors cursor-pointer underline underline-offset-4"
              >
                Inspect Waitlist Registry (Admin Console)
              </button>
            </div>
          </div>

          {/* Form Right column */}
          <div className="lg:col-span-6 relative">
            <div className="absolute inset-0 bg-primary-500/10 rounded-3xl blur-2xl -z-10" />
            
            <Card variant="dark" className="border-slate-800 bg-slate-950 p-8 sm:p-10 shadow-2xl">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="waitlist-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="space-y-5 text-left"
                  >
                    <div>
                      <h4 className="text-xl font-extrabold text-slate-100 tracking-tight">Request Early Access</h4>
                      <p className="text-xs text-slate-400 mt-1">No credit card required. Fill this out to claim your early pricing tier.</p>
                    </div>

                    {errorMsg && (
                      <div className="p-3 bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-bold rounded-xl">
                        {errorMsg}
                      </div>
                    )}

                    {/* Shop Owner Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Owner Name *</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="waitlist-input-name"
                          type="text"
                          required
                          placeholder="Bashir Ahmad"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 text-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500"
                        />
                      </div>
                    </div>

                    {/* Email and Phone Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email Address */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email *</label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="waitlist-input-email"
                            type="email"
                            required
                            placeholder="owner@boutique.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 text-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500"
                          />
                        </div>
                      </div>

                      {/* Phone Number */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Mobile Phone *</label>
                        <div className="relative">
                          <Smartphone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="waitlist-input-phone"
                            type="tel"
                            required
                            placeholder="+1 (555) 000-0000"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 text-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Shop Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Shop Name */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Shop/Brand Name *</label>
                        <div className="relative">
                          <Store className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="waitlist-input-shop"
                            type="text"
                            required
                            placeholder="Royal Bespoke Lab"
                            value={shopName}
                            onChange={(e) => setShopName(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 text-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500"
                          />
                        </div>
                      </div>

                      {/* Shop Type */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Business Model</label>
                        <select
                          id="waitlist-select-type"
                          value={shopType}
                          onChange={(e) => setShopType(e.target.value as ShopType)}
                          className="w-full bg-slate-900 border border-slate-800 text-slate-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 font-semibold"
                        >
                          <option value={ShopType.BESPOKE}>Bespoke Tailoring</option>
                          <option value={ShopType.BRIDAL}>Bridal & Groom Wear</option>
                          <option value={ShopType.CASUAL}>Casual & Pret Boutique</option>
                          <option value={ShopType.UNIFORM}>Uniform & Bulk Orders</option>
                          <option value={ShopType.MULTI_SHOP}>Multi-Shop Franchise</option>
                        </select>
                      </div>
                    </div>

                    {/* Staff size selector */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Staff / Tailors (Karigars) Count</label>
                      <div className="grid grid-cols-3 gap-2.5 text-center">
                        {['1-3 Staff', '4-10 Staff', '11+ Staff'].map((option) => (
                          <div
                            id={`staff-size-option-${option.replace(' ', '-')}`}
                            key={option}
                            onClick={() => setEmployeesCount(option)}
                            className={`p-2 rounded-xl cursor-pointer transition-all border text-xs font-bold ${
                              employeesCount === option
                                ? 'bg-primary-600/25 border-primary-500 text-primary-300'
                                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            {option}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                      <Button
                        id="btn-waitlist-submit"
                        type="submit"
                        variant="amber"
                        className="w-full text-center font-extrabold text-sm sm:text-base py-3"
                        isLoading={isSubmitting}
                      >
                        Claim My Early Access Discount
                      </Button>
                    </div>

                    {/* GDPR and privacy info */}
                    <span className="text-[10px] text-slate-500 font-medium text-center block leading-relaxed pt-1">
                      By submitting, you agree to receive beta program notifications. We zero-spam. Data secure via standard TLS encryption.
                    </span>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 px-4 text-center space-y-6 flex flex-col items-center"
                  >
                    <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 rounded-full flex items-center justify-center animate-bounce shadow-lg shadow-emerald-500/10">
                      <Check className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-2xl font-extrabold text-slate-100">You're On the List!</h4>
                      <p className="text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
                        Thank you for claiming early access to **Darzi Pro**. Your reservation at the **50% lifetime discount** tier is locked.
                      </p>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl w-full max-w-sm text-left text-xs space-y-2">
                      <span className="text-[10px] text-primary-400 uppercase tracking-wider block font-extrabold">Next Milestone:</span>
                      <p className="text-slate-300 font-medium">
                        Check your email inbox shortly. We are dispatching a personal questionnaire to understand your branch requirements so we customize your sandbox environment.
                      </p>
                    </div>

                    <Button
                      id="btn-waitlist-add-another"
                      variant="outline"
                      size="sm"
                      onClick={() => setSubmitted(false)}
                      className="text-slate-300 border-slate-800 hover:bg-slate-900"
                    >
                      Register Another Shop
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};
