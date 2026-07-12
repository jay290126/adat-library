/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Check, Award, Shield, Wifi, Armchair, Grid, BatteryCharging, ChevronLeft, ChevronRight, MessageSquare, Send, ThumbsUp, Lock, HelpCircle } from 'lucide-react';
import { dbStore, Notice, Review, Seat } from '../services/db';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  onAddReview: (review: { fullName: string; rating: number; comment: string; role: string }) => void;
  reviews: Review[];
  notices: Notice[];
  onAddComplaint: (complaint: { fullName: string; category: string; subject: string; message: string }) => void;
  seats: Seat[];
}

export default function HomeView({ onNavigate, onAddReview, reviews, notices, onAddComplaint, seats }: HomeViewProps) {
  // Seat floor map state
  const [selectedFloorMap, setSelectedFloorMap] = useState<'Ground Floor' | 'First Floor' | 'Second Floor'>('Ground Floor');

  // Slider/Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1600&auto=format&fit=crop&q=80',
      title: 'Premium Silent Reading Spaces',
      desc: 'Ergonomic cabins, zero distractions, designed for maximum concentration.',
    },
    {
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop&q=80',
      title: '24x7 High-Speed Study Haven',
      desc: 'Dual-band Wi-Fi, full power backup, and fully air-conditioned halls.',
    },
    {
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&auto=format&fit=crop&q=80',
      title: 'Integrated Discussion & Lounge Zones',
      desc: 'Collaborate with fellow aspirants or take peaceful relaxation breaks during study stretches.',
    },
  ];

  // Auto slide interval
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Review Input State
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRole, setNewReviewRole] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Suggestion Form State
  const [suggestName, setSuggestName] = useState('');
  const [suggestCat, setSuggestCat] = useState('Suggestion');
  const [suggestSubject, setSuggestSubject] = useState('');
  const [suggestMessage, setSuggestMessage] = useState('');
  const [suggestSubmitted, setSuggestSubmitted] = useState(false);

  // FAQ State
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setFaqOpen((prev) => (prev === idx ? null : idx));
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment) return;
    onAddReview({
      fullName: newReviewName,
      role: newReviewRole || 'Adat Member',
      comment: newReviewComment,
      rating: newReviewRating,
    });
    setReviewSubmitted(true);
    setTimeout(() => {
      setNewReviewName('');
      setNewReviewRole('');
      setNewReviewComment('');
      setReviewSubmitted(false);
    }, 3000);
  };

  const submitSuggestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suggestName || !suggestSubject || !suggestMessage) return;
    onAddComplaint({
      fullName: suggestName,
      category: suggestCat,
      subject: suggestSubject,
      message: suggestMessage,
    });
    setSuggestSubmitted(true);
    setTimeout(() => {
      setSuggestName('');
      setSuggestSubject('');
      setSuggestMessage('');
      setSuggestSubmitted(false);
    }, 3000);
  };

  const faqs = [
    { q: 'What are the timing schedules of the library?', a: 'Adat Library is fully functional 24 hours a day, 7 days a week. Members can scan their digital Membership QR code or tap their smart access card at any hour of the day.' },
    { q: 'Are seats fixed or variable?', a: 'We offer fixed premium cabins so that your study material remains safe and your personal comfort zone remains reserved. You can see available seats and select your floor during registration.' },
    { q: 'Is there any emergency backup or Wi-Fi redundancy?', a: 'Yes! We feature dual high-speed redundant optical fiber lines (up to 300 Mbps each) and heavy-duty battery-backed automatic inverter power backup systems to ensure your studies never stop.' },
    { q: 'Can I change my shift or transfer my seat later?', a: 'Certainly! Both seat transfers and shift changes can be requested directly from your student portal or by communicating with the admin desk.' },
    { q: 'Do you provide newspapers and competitive magazines?', a: 'Absolutely! We subscribe to premium daily national newspapers (English & Hindi) and keep copies of leading competitive exam preparation booklets and magazines on the display counter.' },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 pb-12">
      {/* Dynamic Announcement Banner */}
      {notices.filter(n => n.important).length > 0 && (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-900 dark:to-purple-900 text-white text-center py-2 px-4 text-xs font-semibold tracking-wider relative flex justify-center items-center gap-2">
          <Sparkles className="h-4 w-4 animate-pulse" />
          <span>IMPORTANT NOTICE: {notices.filter(n => n.important)[0].title} — Check details on student notice board!</span>
          <button onClick={() => onNavigate('home')} className="underline ml-2 hover:opacity-85 cursor-pointer">View</button>
        </div>
      )}

      {/* Hero / Slider Section */}
      <section className="relative h-[480px] w-full overflow-hidden shadow-2xl">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-transparent"></div>
            </div>

            {/* Slide Content */}
            <div className="absolute inset-x-0 bottom-0 top-0 max-w-7xl mx-auto px-6 sm:px-12 flex flex-col justify-center text-white z-20">
              <div className="max-w-2xl space-y-6">
                <span className="inline-flex items-center gap-1 bg-indigo-500/30 backdrop-blur-md text-indigo-300 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-400/20">
                  <Award className="h-3 w-3" /> State-of-the-Art Focus Center
                </span>
                <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight drop-shadow-md">
                  {slide.title}
                </h1>
                <p className="text-slate-300 text-base sm:text-lg drop-shadow-sm font-medium leading-relaxed">
                  {slide.desc}
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={() => onNavigate('register')}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-105 active:scale-95 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 flex items-center gap-2 cursor-pointer transition-all"
                  >
                    Reserve Seat Now <ArrowRight className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => onNavigate('facilities')}
                    className="px-6 py-3 bg-white/10 hover:bg-white/15 active:scale-95 border border-white/20 hover:border-white/30 text-white font-bold rounded-xl cursor-pointer transition-all"
                  >
                    Explore Facilities
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Slider Navigation Buttons */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/30 hover:bg-indigo-600/80 text-white backdrop-blur-md cursor-pointer transition-colors"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/30 hover:bg-indigo-600/80 text-white backdrop-blur-md cursor-pointer transition-colors"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentSlide ? 'bg-indigo-500 scale-125' : 'bg-white/40'
              }`}
            ></button>
          ))}
        </div>
      </section>

      {/* Bento Grid Features / Facilities Sneak-Peek */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            Designed for Intellectual Breakthroughs
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Adat Library is more than just a library; it is a premium ecosystem offering everything you need to study, sustain, and succeed.
          </p>
        </div>

        {/* Bento Grid Styling */}
        <div className="grid grid-cols-12 gap-6">
          {/* Bento Box 1: 24/7 Access */}
          <div className="col-span-12 md:col-span-8 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
            <div>
              <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-2">24x7 Continuous Access</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-xl">
                Prepare on your own timeline. Our secure digital RFID entry card systems and persistent security allow you access to the reading desks and silent cabins at any minute of the day or night.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-sm font-bold cursor-pointer group-hover:translate-x-1 transition-transform" onClick={() => onNavigate('facilities')}>
              Learn about our security protocols <ArrowRight className="h-4 w-4" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-2xl"></div>
          </div>

          {/* Bento Box 2: High Speed WiFi */}
          <div className="col-span-12 md:col-span-4 bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl text-white flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div>
              <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mb-6">
                <Wifi className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Dual Redundant WiFi</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                Experience ultra-stable fiber internet with backup lines. Download lectures, buffer standard test series, or attend webinars instantly at 300 Mbps.
              </p>
            </div>
            <div className="mt-8 font-bold text-sm bg-white/20 py-2 px-4 rounded-xl text-center backdrop-blur-md">
              Gigabit-Capable Infrastructure
            </div>
            <div className="absolute -bottom-16 -right-16 w-36 h-36 bg-white/10 rounded-full blur-2xl"></div>
          </div>

          {/* Bento Box 3: Ergonomic Cabins */}
          <div className="col-span-12 sm:col-span-6 md:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col gap-4">
            <div className="w-10 h-10 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center">
              <Armchair className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-800 dark:text-white mb-1">Ergonomic Cabins</h4>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                Study comfortably in our custom-designed high-back executive chairs with wide work desks made for long, strain-free study sessions.
              </p>
            </div>
          </div>

          <div className="col-span-12 sm:col-span-6 md:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col gap-4">
            <div className="w-10 h-10 bg-pink-50 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400 rounded-xl flex items-center justify-center">
              <BatteryCharging className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-800 dark:text-white mb-1">Dedicated Cabin Ports</h4>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                Every study booth is wired with multiple heavy-duty charging ports, USB adapters, and high-intensity overhead adjustable lights.
              </p>
            </div>
          </div>

          {/* Bento Box 4: Active Seats */}
          <div className="col-span-12 md:col-span-4 bg-slate-900 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Live Availability</span>
              <p className="text-4xl font-black mt-2">120 Total</p>
              <p className="text-slate-400 text-sm mt-1">Ergonomic cabins split into peaceful zones across 3 silent floors.</p>
            </div>
            <div className="mt-6">
              <button
                onClick={() => onNavigate('membership')}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl cursor-pointer text-sm transition-all text-center block shadow-lg shadow-indigo-600/20"
              >
                Join Today
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </section>

      {/* Live Floor Seat Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm p-8">
          <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-900/30">
                <Grid className="h-3.5 w-3.5" /> Real-Time Cabin Occupancy
              </span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-2">
                Live Seat Status (Floor Plan Layout)
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Check which cabins are currently Khali (Available) or Booked before booking your membership.</p>
            </div>

            {/* Floor Filter Tabs */}
            <div className="flex gap-1 p-1 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
              {(['Ground Floor', 'First Floor', 'Second Floor'] as const).map((floor) => (
                <button
                  key={floor}
                  onClick={() => setSelectedFloorMap(floor)}
                  className={`px-3 py-1.5 text-[10px] font-black rounded-xl transition-all cursor-pointer uppercase tracking-wider ${
                    selectedFloorMap === floor
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {floor}
                </button>
              ))}
            </div>
          </div>

          {/* Map Legend */}
          <div className="flex flex-wrap gap-4 items-center border-b border-slate-100 dark:border-slate-800/60 pb-6 mb-8 text-[11px] font-bold">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 bg-emerald-500 rounded-md flex items-center justify-center">
                <Check className="h-2 w-2 text-white" />
              </span>
              <span className="text-slate-600 dark:text-slate-300">Khali / Available ({seats.filter(s => s.floor === selectedFloorMap && s.status === 'Available').length})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 bg-indigo-600 rounded-md"></span>
              <span className="text-slate-600 dark:text-slate-300">Booked / Occupied ({seats.filter(s => s.floor === selectedFloorMap && s.status === 'Occupied').length})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 bg-amber-500 rounded-md"></span>
              <span className="text-slate-600 dark:text-slate-300">Reserved ({seats.filter(s => s.floor === selectedFloorMap && s.status === 'Reserved').length})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 bg-slate-300 dark:bg-slate-700 rounded-md border border-dashed border-slate-400"></span>
              <span className="text-slate-600 dark:text-slate-300">Maintenance ({seats.filter(s => s.floor === selectedFloorMap && s.status === 'Maintenance').length})</span>
            </div>
          </div>

          {/* Interactive Seat Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {seats
              .filter((s) => s.floor === selectedFloorMap)
              .map((seat) => {
                const isAvailable = seat.status === 'Available';
                const isOccupied = seat.status === 'Occupied';
                const isReserved = seat.status === 'Reserved';
                const isMaintenance = seat.status === 'Maintenance';

                return (
                  <div
                    key={seat.id}
                    className={`p-3.5 rounded-2xl border transition-all relative overflow-hidden flex flex-col justify-between h-20 ${
                      isAvailable
                        ? 'bg-emerald-50/20 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900/20 text-emerald-800 dark:text-emerald-300'
                        : isOccupied
                        ? 'bg-indigo-50/20 dark:bg-indigo-950/10 border-indigo-100 dark:border-indigo-900/20 text-indigo-800 dark:text-indigo-300'
                        : isReserved
                        ? 'bg-amber-50/20 dark:bg-amber-950/10 border-amber-100 dark:border-amber-900/20 text-amber-800 dark:text-amber-300'
                        : 'bg-slate-100/60 dark:bg-slate-800/20 border-slate-200/50 dark:border-slate-700/30 text-slate-400'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-black tracking-wide">{seat.seatNumber}</span>
                      <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider ${
                        isAvailable ? 'bg-emerald-500 text-white' : isOccupied ? 'bg-indigo-600 text-white' : isReserved ? 'bg-amber-500 text-white' : 'bg-slate-400 text-white'
                      }`}>
                        {isAvailable ? 'Khali' : isOccupied ? 'Booked' : isReserved ? 'Reserved' : 'Block'}
                      </span>
                    </div>

                    <div className="mt-2 text-left">
                      <p className="text-[9px] font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider truncate">
                        {seat.section.replace(' Section', '').replace(' Cabin', '')}
                      </p>
                    </div>
                  </div>
                );
              })}
          </div>

          <div className="mt-6 bg-slate-50 dark:bg-slate-950 rounded-2xl p-4 text-center border border-slate-100 dark:border-slate-900">
            <p className="text-xs text-slate-500 leading-relaxed">
              Want to claim a specific empty cabin? <button onClick={() => onNavigate('register')} className="text-indigo-600 dark:text-indigo-400 font-extrabold hover:underline">Register an Account</button> and choose any seat marked as <strong className="text-emerald-600 dark:text-emerald-400">Khali (Available)</strong> instantly.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing / Memberships Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Structured Membership Plans</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Choose the plan that matches your intensive exam preparation timeline.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dbStore.getPlans().map((plan) => (
            <div
              key={plan.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm p-6 flex flex-col justify-between hover:scale-[1.02] transition-all"
            >
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400">₹{plan.price}</span>
                  <span className="text-slate-400 text-xs">/ {plan.duration} {plan.duration === 1 ? 'Month' : 'Months'}</span>
                </div>
                <div className="border-t border-slate-100 dark:border-slate-800/60 my-4"></div>
                <ul className="space-y-2.5">
                  {plan.benefits.slice(0, 5).map((ben, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <button
                  onClick={() => onNavigate('register')}
                  className="w-full bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 text-indigo-600 dark:text-indigo-400 font-bold py-2.5 rounded-xl cursor-pointer text-xs text-center transition-all border border-indigo-100 dark:border-slate-700/60"
                >
                  Register
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Notice Board Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm p-8">
          <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="text-indigo-600 h-6 w-6" /> Student Notice Board
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Stay informed with the latest schedules, exam updates, and holidays.</p>
            </div>
            <span className="text-xs font-bold uppercase tracking-widest bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-900/30">
              Smart Card Entry Enabled
            </span>
          </div>

          <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className={`p-4 rounded-2xl border transition-colors ${
                  notice.important
                    ? 'bg-amber-50/50 dark:bg-amber-950/10 border-amber-100 dark:border-amber-900/20'
                    : 'bg-slate-50/50 dark:bg-slate-800/25 border-slate-100 dark:border-slate-800/50'
                }`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{notice.category}</span>
                      {notice.important && (
                        <span className="text-[10px] font-black uppercase bg-amber-500 text-slate-950 px-2 py-0.5 rounded">URGENT</span>
                      )}
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white mt-1">{notice.title}</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-xs mt-1.5 leading-relaxed">{notice.content}</p>
                  </div>
                  <span className="text-slate-400 dark:text-slate-500 text-[10px] font-bold shrink-0">{notice.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Reviews & Slider Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 grid grid-cols-12 gap-8">
        {/* Left: Review List */}
        <div className="col-span-12 md:col-span-7 space-y-6">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Approved Student Reviews</h2>
          <div className="space-y-4">
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex gap-4">
                <img src={rev.photo} alt={rev.fullName} className="w-12 h-12 rounded-full object-cover shrink-0" />
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{rev.fullName}</h4>
                      <p className="text-slate-400 text-xs">{rev.role}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, rIdx) => (
                        <span key={rIdx} className={`text-sm ${rIdx < rev.rating ? 'text-amber-400' : 'text-slate-200'}`}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed italic">"{rev.comment}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Submit Review Form */}
        <div className="col-span-12 md:col-span-5 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Share Your Experience</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs mb-6">Are you a registered student? Let others know about our workspace comfort.</p>
            {reviewSubmitted ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-2xl text-center text-xs font-semibold">
                Thank you! Your review has been submitted for admin approval.
              </div>
            ) : (
              <form onSubmit={submitReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Role / Target Exam</label>
                  <input
                    type="text"
                    value={newReviewRole}
                    onChange={(e) => setNewReviewRole(e.target.value)}
                    placeholder="e.g. UPSC Aspirant, CA Student"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReviewRating(star)}
                        className={`text-2xl cursor-pointer transition-transform hover:scale-110 ${
                          star <= newReviewRating ? 'text-amber-400' : 'text-slate-200 dark:text-slate-800'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Your Review</label>
                  <textarea
                    required
                    rows={3}
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    placeholder="Write your review comments here..."
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl cursor-pointer text-xs shadow-md transition-colors"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Frequently Asked Questions</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Find answers to common inquiries regarding facilities, registration, and seating rules.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full text-left px-6 py-4 flex justify-between items-center font-bold text-slate-800 dark:text-white text-sm focus:outline-none cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/45"
              >
                <span>{faq.q}</span>
                <HelpCircle className={`h-5 w-5 text-indigo-500 transition-transform ${faqOpen === idx ? 'rotate-180' : ''}`} />
              </button>
              {faqOpen === idx && (
                <div className="px-6 pb-5 pt-1 border-t border-slate-50 dark:border-slate-800/60 text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Suggestion / Complaint Box Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-8">
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Suggestion & Complaint Box</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Have any feedback or issue? Submit anonymously or with your details. Our manager reviews this inbox daily.</p>
          {suggestSubmitted ? (
            <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-2xl text-center text-xs font-semibold">
              Thank you! Your message has been logged in the audit database. Our team will resolve any concern.
            </div>
          ) : (
            <form onSubmit={submitSuggestion} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Your Name / Student ID</label>
                  <input
                    type="text"
                    required
                    value={suggestName}
                    onChange={(e) => setSuggestName(e.target.value)}
                    placeholder="Enter name or 'Anonymous'"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Category</label>
                  <select
                    value={suggestCat}
                    onChange={(e) => setSuggestCat(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
                  >
                    <option value="Suggestion">Suggestion</option>
                    <option value="Complaint">Complaint</option>
                    <option value="Technical Issue">Technical Issue</option>
                    <option value="General Query">General Query</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Subject</label>
                <input
                  type="text"
                  required
                  value={suggestSubject}
                  onChange={(e) => setSuggestSubject(e.target.value)}
                  placeholder="Summary of your request"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Detailed Message</label>
                <textarea
                  required
                  rows={4}
                  value={suggestMessage}
                  onChange={(e) => setSuggestMessage(e.target.value)}
                  placeholder="Explain your suggestion or complaint in detail..."
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-slate-900 dark:bg-indigo-600 hover:bg-slate-850 dark:hover:bg-indigo-700 text-white font-bold py-3 rounded-xl cursor-pointer text-xs shadow-md transition-colors"
              >
                Submit Feedback
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Contact Section with Dynamic QR / Map visualizer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-8 grid grid-cols-12 gap-8 items-center">
          {/* Left info */}
          <div className="col-span-12 md:col-span-6 space-y-6">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Visit Our Premium Hub</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">We are conveniently located at the center of the student educational cluster, featuring ample parking and seamless transport connectivity.</p>

            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
              <p>📍 <strong>Address:</strong> Flat 4B, Sector 62, Opp. Metro Station Gate 2, Noida, Uttar Pradesh</p>
              <p>📞 <strong>Phone:</strong> +91 98765 43210 / +91 87654 32109</p>
              <p>✉️ <strong>Email:</strong> support@adatlibrary.com / admissions@adatlibrary.com</p>
              <p>⏰ <strong>Hours:</strong> Open 24 Hours, 365 Days a Year</p>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800/80 my-6"></div>

            <div className="flex items-center gap-4">
              {/* UPI Instant QR Code mockup */}
              <div className="w-24 h-24 bg-slate-100 dark:bg-slate-950 p-2 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center relative">
                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=adat@sbi%26pn=Adat%2520Library%26cu=INR')` }}></div>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">UPI QR Scanner Ready</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Scan to pay registration fee instantly. Support team will verify receipt in 2 mins.</p>
              </div>
            </div>
          </div>

          {/* Right map mockup */}
          <div className="col-span-12 md:col-span-6 h-64 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden relative shadow-inner">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800')` }}></div>
            <div className="absolute inset-0 bg-indigo-900/10 backdrop-blur-[1px]"></div>
            {/* Marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20">
              <div className="bg-indigo-600 text-white font-bold text-[10px] py-1 px-3.5 rounded-full shadow-lg border border-white whitespace-nowrap animate-bounce flex items-center gap-1">
                📍 Adat Library (HQ)
              </div>
              <div className="w-2 h-2 bg-indigo-600 rounded-full border border-white mt-1"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 mt-24 pt-8 text-center max-w-7xl mx-auto px-4 text-xs text-slate-400">
        <p>© 2026 Adat Library Management System. Crafted for academic success and silent focus. Dual-line Wi-Fi Certified.</p>
      </footer>
    </div>
  );
}
