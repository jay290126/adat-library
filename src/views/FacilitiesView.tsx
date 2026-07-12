/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Clock, Wifi, Wind, Armchair, HelpCircle, Power, ShieldAlert, Monitor, Coffee, Key, FileText, Check, Sparkles, LogIn, Compass, ShieldCheck } from 'lucide-react';

export default function FacilitiesView() {
  const facilitiesList = [
    { title: '24x7 Access Open', desc: 'No constraints on your schedule. Work or study early mornings, late nights, or full weekends.', icon: Clock, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400' },
    { title: 'Gigabit dual Wi-Fi', desc: 'Dual-band fiber optic connections (300 Mbps bandwidth) with auto-failover redundancy.', icon: Wifi, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-400' },
    { title: 'AC Reading Hall', desc: 'Fully air-conditioned halls with uniform cooling and silent exhaust systems.', icon: Wind, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40 dark:text-cyan-400' },
    { title: 'Comfortable Chairs', desc: 'High-back ergonomic adjustable mesh chairs designed for 12+ hours of pain-free sitting.', icon: Armchair, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40 dark:text-purple-400' },
    { title: 'Individual Cabins', desc: 'Partitioned private cabins providing absolute privacy and spacious desktop surfaces.', icon: Compass, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400' },
    { title: 'Heavy Charging Ports', desc: 'Every single cabin features 3-pin plugs, dual USB charging ports, and individual light controls.', icon: Power, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400' },
    { title: 'CCTV Security', desc: 'Continuous indoor and outdoor CCTV monitoring linked directly to security desk.', icon: ShieldAlert, color: 'text-red-600 bg-red-50 dark:bg-red-950/40 dark:text-red-400' },
    { title: 'Refreshment & Lounge Area', desc: 'Continuous cold and warm RO water dispenser with a comfortable lounge space for mind relaxation.', icon: Compass, color: 'text-orange-600 bg-orange-50 dark:bg-orange-950/40 dark:text-orange-400' },
    { title: 'Continuous Power Backup', desc: 'Heavy-duty automatic power generator backup ensures zero downtime for your electronics.', icon: Sparkles, color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/40 dark:text-yellow-400' },
    { title: 'Personal Locker Facility', desc: 'Lockers with mechanical combinations to store your heavy books and study material securely.', icon: Key, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40 dark:text-teal-400' },
    { title: 'Printing & Scanning Desk', desc: 'In-house high-speed laser printer and digital scanner for printing notes and question sheets.', icon: FileText, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400' },
    { title: 'Smart RFID Entry Gates', desc: 'Contactless high-security digital access gates ensuring only active registered members can enter.', icon: LogIn, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-400' },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-900/30 mb-4">
            <ShieldCheck className="h-4.5 w-4.5" /> High-Performance Infrastructure
          </span>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Facilities Built for Ultimate Focus</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Every element of Adat Library is optimized to support high-intensity preparations for competitive exams.</p>
        </div>

        {/* Facilities Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {facilitiesList.map((fac, idx) => {
            const IconComp = fac.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between hover:scale-[1.02] hover:shadow-md transition-all group"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${fac.color} transition-all group-hover:scale-110`}>
                    <IconComp className="h-6 w-6" />
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-2">{fac.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{fac.desc}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-800/40 flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  <Check className="h-3.5 w-3.5" /> Included in all plans
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
