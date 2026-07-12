/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { dbStore } from '../services/db';

interface MembershipPlansViewProps {
  onNavigate: (view: string) => void;
}

export default function MembershipPlansView({ onNavigate }: MembershipPlansViewProps) {
  const plans = dbStore.getPlans();

  const additionalInfo = [
    { title: 'Security Deposit', desc: 'A refundable safety deposit of ₹500 is taken during registration for lockers.' },
    { title: 'Easy Seat Transfer', desc: 'Need to shift floors or move seats? Direct request can be filed on student profiles.' },
    { title: 'Renewal Reminders', desc: 'Automated notification alerts and WhatsApp reminders are generated 3 days before expiry.' },
    { title: 'Silent Hours Mandate', desc: 'To preserve zero-distraction silence, group discussions must strictly occur in discussion zones.' },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-900/30 mb-4">
            <ShieldCheck className="h-4.5 w-4.5" /> High-Value Membership Plans
          </span>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Structured Membership Packages</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Select the membership duration that perfectly fits your examination preparation timeline.</p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-md p-8 flex flex-col justify-between hover:shadow-lg hover:scale-[1.02] transition-all relative overflow-hidden"
            >
              {plan.id === 'plan-halfyear' && (
                <span className="absolute top-4 right-[-32px] bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-[9px] uppercase tracking-widest py-1 px-10 rotate-45 shadow-sm">
                  POPULAR
                </span>
              )}
              {plan.id === 'plan-yearly' && (
                <span className="absolute top-4 right-[-32px] bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-[9px] uppercase tracking-widest py-1 px-10 rotate-45 shadow-sm">
                  BEST VAL
                </span>
              )}

              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-xs mb-6">Duration: {plan.duration} {plan.duration === 1 ? 'Month' : 'Months'}</p>

                <div className="flex items-baseline gap-1 my-6">
                  <span className="text-4xl font-black text-indigo-600 dark:text-indigo-400">₹{plan.price}</span>
                  <span className="text-slate-400 text-xs">/ plan</span>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800/80 my-5"></div>

                <ul className="space-y-3">
                  {plan.benefits.map((ben, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => onNavigate('register')}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl cursor-pointer text-xs shadow-md transition-all text-center flex justify-center items-center gap-1.5"
                >
                  Register Now <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Terms Info */}
        <div className="mt-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8">
          <h3 className="font-extrabold text-slate-950 dark:text-white text-lg mb-6">Important Membership Rules & Guidelines</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalInfo.map((info, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1">
                  <HelpCircle className="h-4 w-4 text-indigo-500" /> {info.title}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
