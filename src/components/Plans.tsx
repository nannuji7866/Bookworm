import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, ChevronRight } from 'lucide-react';
import { PLANS } from '../data';

interface PlansProps {
  darkMode: boolean;
  onSelectPlan: (planId: string) => void;
}

export default function Plans({ darkMode, onSelectPlan }: PlansProps) {
  return (
    <section id="plans" className="py-20 md:py-28 relative">
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-sun-gold/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Elements */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-sun-gold mb-3">
            Simple, Honest Pricing
          </h2>
          <p className={`font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight ${
            darkMode ? 'text-white' : 'text-neutral-900'
          }`}>
            Flexible Passes for Every Preparation Cycle
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-sun-bright to-sun-gold mx-auto mt-6 rounded-full" />
          <p className="text-xs sm:text-sm text-neutral-400 mt-4 leading-relaxed font-sans">
            No long term binds or registration deposits. Upgrade, pause, or switch plans anytime. Save more with monthly programs.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
          {PLANS.map((plan, index) => {
            const isPopular = plan.popular;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`rounded-3xl border flex flex-col justify-between p-6 sm:p-8 transition-all duration-300 relative ${
                  isPopular
                    ? darkMode
                      ? 'bg-[#333333] border-sun-gold/80 hover:shadow-[0_8px_30px_rgba(47,159,196,0.06)]'
                      : 'bg-white border-sun-gold hover:shadow-[0_12px_30px_rgba(19,122,156,0.12)] ring-1 ring-sun-gold'
                    : darkMode
                      ? 'bg-[#333333]/30 border-neutral-800/80 hover:border-neutral-700'
                      : 'bg-white border-neutral-200 hover:border-neutral-300'
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-sun-bright to-sun-gold text-white text-[10px] font-bold font-mono tracking-widest uppercase py-1 px-4 rounded-full shadow-md">
                    Most Popular
                  </span>
                )}

                {/* Plan Content */}
                <div>
                  <h3 className={`font-display font-extrabold text-xl mb-2 tracking-wide ${
                    darkMode ? 'text-white' : 'text-neutral-900'
                  }`}>
                    {plan.name}
                  </h3>
                  
                  {/* Price */}
                  <div className="flex items-baseline mb-4">
                    <span className={`text-4xl font-display font-black tracking-tight ${
                      darkMode ? 'text-white' : 'text-neutral-900'
                    }`}>
                      {plan.price}
                    </span>
                    {plan.period !== 'flexible' && (
                      <span className="text-xs text-neutral-400 font-mono ml-1.5 capitalize">
                        / {plan.period}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-400 font-sans leading-relaxed mb-6 pb-6 border-b border-neutral-800/10">
                    {plan.description}
                  </p>

                  {/* Bullet features */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start space-x-2.5 text-xs font-sans text-neutral-300">
                        <span className={`p-0.5 rounded-full mt-0.5 ${
                          isPopular ? 'bg-[#137A9C] text-white' : 'bg-neutral-800 text-neutral-400'
                        }`}>
                          <Check size={11} strokeWidth={3} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Form Hook */}
                <div>
                  <button
                    onClick={() => onSelectPlan(plan.id)}
                    className={`w-full py-3.5 px-4 rounded-xl text-center font-display font-extrabold text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                      isPopular
                        ? 'bg-[#137A9C] hover:bg-[#0A5D78] text-white shadow-md shadow-sun-gold/10'
                        : darkMode
                          ? 'bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-800 hover:border-neutral-700'
                          : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-200'
                    }`}
                  >
                    Enquire Now
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
