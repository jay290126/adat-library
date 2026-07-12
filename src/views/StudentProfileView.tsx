/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { dbStore, Student, Payment, Attendance, SupportTicket, Book } from '../services/db';
import {
  User, Calendar, Clock, DollarSign, MessageSquare, Printer, Sparkles, BookOpen, Send, Download, HelpCircle,
  Play, ThumbsUp, ChevronDown, Check, Loader2, ArrowRight
} from 'lucide-react';

interface StudentProfileViewProps {
  student: Student;
  payments: Payment[];
  attendance: Attendance[];
  tickets: SupportTicket[];
  onAddTicket: (ticket: { category: string; subject: string; message: string }) => void;
}

export default function StudentProfileView({
  student, payments, attendance, tickets, onAddTicket
}: StudentProfileViewProps) {
  // Tabs within student profile
  const [activeTab, setActiveTab] = useState<'profile' | 'ebooks' | 'ai-planner' | 'chat' | 'attendance' | 'payments' | 'tickets'>('profile');

  // AI Planner States (Gemini endpoint)
  const [examCategory, setExamCategory] = useState('');
  const [currentBooks, setCurrentBooks] = useState('');
  const [examGoals, setExamGoals] = useState('');
  const [isGeneratingPlanner, setIsGeneratingPlanner] = useState(false);
  const [aiPlannerResults, setAiPlannerResults] = useState<{
    recommendations: { title: string; author: string; reason: string }[];
    tips: string[];
  } | null>(null);

  // AI Chat Bot States (Gemini endpoint)
  const [chatMessage, setChatMessage] = useState('');
  const [isSendingChat, setIsSendingChat] = useState(false);
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: `Hi ${student.fullName}! I am your Adat AI Librarian. Ask me anything about our silent cabins, exam strategies, library timings, or book directories!` }
  ]);

  // Support Ticket Form
  const [ticketCategory, setTicketCategory] = useState('Seat Change');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  // E-books catalog
  const [ebookFilter, setEbookFilter] = useState('All');
  const ebooks: Book[] = [
    { id: 'b-1', title: 'Indian Polity - Constitution Highlights', author: 'M. Laxmikanth Highlights', category: 'UPSC', pdfUrl: '#', isAvailable: true, type: 'E-Book' },
    { id: 'b-2', title: 'General Studies Paper I: Ancient History', author: 'R.S. Sharma (Brief Notes)', category: 'UPSC', pdfUrl: '#', isAvailable: true, type: 'E-Book' },
    { id: 'b-3', title: 'Advanced Corporate Financial Accounting', author: 'CA Study Circles Notes', category: 'CA / CS', pdfUrl: '#', isAvailable: true, type: 'E-Book' },
    { id: 'b-4', title: 'Quantitative Aptitude Practice Workbook', author: 'R.S. Aggarwal Notes', category: 'General Aptitude', pdfUrl: '#', isAvailable: true, type: 'E-Book' },
    { id: 'b-5', title: 'High-Performance Study Hacks for Competitive Exams', author: 'Adat Research Hub', category: 'General Aptitude', pdfUrl: '#', isAvailable: true, type: 'E-Book' },
    { id: 'b-6', title: 'Digital Electronics & Logic Design Guide', author: 'GATE CS Prep Circle', category: 'GATE', pdfUrl: '#', isAvailable: true, type: 'E-Book' },
  ];

  const filteredEbooks = ebookFilter === 'All' ? ebooks : ebooks.filter(b => b.category === ebookFilter);

  // Trigger real backend API call for AI recommendations
  const handleGeneratePlanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!examCategory) return;

    setIsGeneratingPlanner(true);
    setAiPlannerResults(null);

    try {
      const response = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: examCategory,
          currentBooks,
          goals: examGoals,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setAiPlannerResults(data);
      } else {
        throw new Error('Server error during recommendation');
      }
    } catch (err) {
      console.error(err);
      // Fallback offline recommendations
      setAiPlannerResults({
        recommendations: [
          { title: `Mastering ${examCategory}`, author: 'Adat Academic Publishers', reason: 'Tailored study guidelines covering syllabus highlights.' },
          { title: 'Focus & Productivity Hacks', author: 'Adat Research', reason: 'Designed for long silent-zone study stretches.' }
        ],
        tips: [
          'Study in 45-minute blocks followed by a 5-minute relaxation break.',
          'Review notes weekly for high retention.'
        ]
      });
    } finally {
      setIsGeneratingPlanner(false);
    }
  };

  // Trigger real backend API call for Chatbot
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = chatMessage;
    setChatMessage('');
    setChatHistory((prev) => [...prev, { role: 'user', text: userMsg }]);
    setIsSendingChat(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: chatHistory.slice(-6), // Send last 3 turns
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setChatHistory((prev) => [...prev, { role: 'model', text: data.reply }]);
      } else {
        throw new Error('Server error during chat');
      }
    } catch (err) {
      console.error(err);
      setChatHistory((prev) => [
        ...prev,
        { role: 'model', text: "I'm experiencing connectivity issues to my database. I can still assist you offline: our library features 24x7 secure smart card entry, dual fiber Wi-Fi, and private AC cabins!" }
      ]);
    } finally {
      setIsSendingChat(false);
    }
  };

  const handleAddTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) return;

    onAddTicket({
      category: ticketCategory,
      subject: ticketSubject,
      message: ticketMessage,
    });

    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubject('');
      setTicketMessage('');
      setTicketSubmitted(false);
    }, 4000);
  };

  const handlePrintReceipt = (pay: Payment) => {
    window.print();
  };

  const qrData = `LUM-ID:${student.id}|SEAT:${student.preferredSeat}|PLAN:${student.membershipPlanId}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrData)}`;

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* PROFILE CARD LEFT PANEL */}
          <div className="col-span-12 lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 p-6 shadow-md space-y-6 text-center relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>

            <div className="flex flex-col items-center">
              <img src={student.photo} alt={student.fullName} className="w-24 h-24 rounded-2xl object-cover border-2 border-indigo-100 dark:border-slate-800" />
              <h2 className="text-xl font-black text-slate-900 dark:text-white mt-4">{student.fullName}</h2>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-0.5">{student.id}</p>
              <span className="mt-3.5 px-3 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 rounded-full text-[10px] font-bold border border-emerald-100 dark:border-emerald-900/30">
                ● MEMBERSHIP ACTIVE
              </span>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800/80 my-4"></div>

            <div className="text-left space-y-3.5 text-xs text-slate-600 dark:text-slate-400">
              <p>📍 <strong>Assigned Desk:</strong> Cabin {student.preferredSeat}</p>
              <p>⏰ <strong>Shift timings:</strong> {student.preferredShift}</p>
              <p>💰 <strong>Plan Package:</strong> {student.membershipPlanId.replace('plan-', '').toUpperCase()}</p>
              <p>📅 <strong>Valid Expiry:</strong> {student.expiryDate}</p>
              <p>📞 <strong>Phone:</strong> {student.mobileNumber}</p>
            </div>

            {/* Micro QR scanner mockup */}
            <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 flex flex-col items-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Gate Digital Access QR Code</p>
              <div className="w-32 h-32 bg-white p-2 border border-slate-200 dark:border-slate-800 rounded-2xl">
                <img src={qrUrl} alt="QR Scanner" className="w-full h-full" />
              </div>
              <p className="text-[9px] text-slate-400 mt-2">Scan at the digital gate reader for contactless entry.</p>
            </div>
          </div>

          {/* TAB CONTENT RIGHT PANEL */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            {/* Tabs Selector Navigation */}
            <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-wrap gap-1 shadow-sm shrink-0">
              {([
                { id: 'profile', label: 'Welcome Portal', icon: User },
                { id: 'ebooks', label: 'E-Books Hub', icon: BookOpen },
                { id: 'ai-planner', label: 'AI Study Guide', icon: Sparkles },
                { id: 'chat', label: 'AI Librarian', icon: Send },
                { id: 'attendance', label: 'My Attendance', icon: Calendar },
                { id: 'payments', label: 'Receipts Ledger', icon: DollarSign },
                { id: 'tickets', label: 'Help Desk', icon: MessageSquare },
              ] as const).map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl flex items-center gap-2 font-bold text-[10px] uppercase tracking-wider cursor-pointer transition-all ${
                      activeTab === tab.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-850/30'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* TAB CONTENT MODULES */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm p-8 min-h-[420px]">
              {/* TAB: PROFILE / WELCOME */}
              {activeTab === 'profile' && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">Welcome, {student.fullName.split(' ')[0]}!</h3>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">Secure your books inside cabin {student.preferredSeat}. Dedicated lounge areas are available for study breaks. Focus, concentrate, and let silence guide your breakthrough.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                    <div className="p-4 bg-slate-50 dark:bg-slate-850/30 rounded-2xl border border-slate-100/50">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Days Logged</p>
                      <p className="text-2xl font-black text-slate-850 dark:text-white">{attendance.filter(a => a.status === 'Present').length} Sessions</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-850/30 rounded-2xl border border-slate-100/50">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Next Renewal</p>
                      <p className="text-2xl font-black text-red-500">{student.expiryDate}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-850/30 rounded-2xl border border-slate-100/50">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Preferred Shift</p>
                      <p className="text-sm font-black text-indigo-600 dark:text-indigo-400 truncate mt-1.5">{student.preferredShift.split(' ')[0]}</p>
                    </div>
                  </div>

                  {/* Daily motivational quote */}
                  <div className="p-6 bg-gradient-to-tr from-indigo-900 to-purple-950 text-white rounded-2xl space-y-2 relative overflow-hidden">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-80 flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-indigo-400" /> Focus Mandate</p>
                    <p className="text-xs leading-relaxed italic">"Silence is not empty; it is full of answers. Keep pushing your limits inside our reading cabins."</p>
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
                  </div>
                </div>
              )}

              {/* TAB: E-BOOKS DIRECTORY */}
              {activeTab === 'ebooks' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex flex-wrap justify-between items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white">Adat Digital Library</h3>
                      <p className="text-xs text-slate-500 mt-0.5">Complimentary study guides and syllabus notes prepared by our research hub.</p>
                    </div>

                    <select
                      value={ebookFilter}
                      onChange={(e) => setEbookFilter(e.target.value)}
                      className="px-3.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200 focus:outline-none"
                    >
                      <option value="All">All Categories</option>
                      <option value="UPSC">UPSC</option>
                      <option value="CA / CS">CA / CS</option>
                      <option value="GATE">GATE</option>
                      <option value="General Aptitude">General Aptitude</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredEbooks.map(book => (
                      <div key={book.id} className="p-4 bg-slate-50 dark:bg-slate-850/30 rounded-2xl border border-slate-100 dark:border-slate-800/40 flex justify-between items-center text-xs hover:scale-[1.01] transition-transform">
                        <div>
                          <span className="text-[9px] font-black uppercase bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded">{book.category}</span>
                          <h4 className="font-extrabold text-slate-850 dark:text-white mt-1.5">{book.title}</h4>
                          <p className="text-[10px] text-slate-400 mt-0.5">{book.author}</p>
                        </div>
                        <button
                          onClick={() => alert(`Adat Premium Member verified! Digital e-book "${book.title}" download triggered.`)}
                          className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl cursor-pointer shadow-sm transition-all text-xs flex items-center justify-center"
                          title="Download PDF"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: AI PLANNER */}
              {activeTab === 'ai-planner' && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-1.5"><Sparkles className="h-5 w-5 text-indigo-500 animate-pulse" /> AI Study Assistant & Recommendations</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Let Gemini analyze your current examination targets and books to build customized strategies, schedules, and recommended readings.</p>
                  </div>

                  <form onSubmit={handleGeneratePlanner} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Target Exam / Category *</label>
                        <input
                          type="text"
                          required
                          value={examCategory}
                          onChange={(e) => setExamCategory(e.target.value)}
                          placeholder="e.g. UPSC, CA Final, GATE CS"
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Current Books & Materials</label>
                        <input
                          type="text"
                          value={currentBooks}
                          onChange={(e) => setCurrentBooks(e.target.value)}
                          placeholder="e.g. Laxmikanth, NCERTs, Test series notes"
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Key Study Obstacles or Goals</label>
                      <input
                        type="text"
                        value={examGoals}
                        onChange={(e) => setExamGoals(e.target.value)}
                        placeholder="e.g. Struggling with time management / Answer writing consistency"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isGeneratingPlanner}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black text-xs uppercase tracking-wider cursor-pointer shadow-md flex justify-center items-center gap-2"
                    >
                      {isGeneratingPlanner ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Analyzing preparation metrics with Gemini...
                        </>
                      ) : (
                        <>
                          Generate AI Study Strategy <ArrowRight className="h-4.5 w-4.5" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* AI Results Block */}
                  {aiPlannerResults && (
                    <div className="mt-8 bg-indigo-50/40 dark:bg-indigo-950/20 rounded-2xl border border-indigo-100 dark:border-indigo-900/30 p-6 space-y-6 animate-scale-up">
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">📚 Recommended Books & Resources</h4>
                        <div className="grid grid-cols-1 gap-4 mt-3">
                          {aiPlannerResults.recommendations.map((rec, idx) => (
                            <div key={idx} className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850 flex flex-col gap-1 text-xs">
                              <p className="font-extrabold text-slate-850 dark:text-white">{rec.title}</p>
                              <p className="text-[10px] text-slate-400">By: {rec.author}</p>
                              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 italic leading-relaxed">"{rec.reason}"</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-indigo-100 dark:border-indigo-900/30 pt-4">
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">⏱️ Focus Timelines & Strategies</h4>
                        <ul className="space-y-2 mt-3 text-xs">
                          {aiPlannerResults.tips.map((tip, idx) => (
                            <li key={idx} className="flex items-start gap-2 leading-relaxed text-slate-600 dark:text-slate-450">
                              <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB: AI LIBRARIAN CHAT */}
              {activeTab === 'chat' && (
                <div className="space-y-6 animate-fade-in flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-1.5">💬 Resident AI Librarian</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Need help finding a book topic, knowing the silent hours, or locker pricing? Send a direct prompt to our resident AI manager!</p>
                  </div>

                  {/* Chat logs */}
                  <div className="flex-1 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 p-4 h-64 overflow-y-auto space-y-3 pr-2 my-4">
                    {chatHistory.map((h, idx) => (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-2xl max-w-sm text-xs leading-relaxed shadow-sm ${
                          h.role === 'user'
                            ? 'bg-indigo-600 text-white ml-auto'
                            : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border'
                        }`}
                      >
                        {h.text}
                      </div>
                    ))}
                    {isSendingChat && (
                      <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border flex items-center gap-1.5 text-xs text-slate-400 w-40">
                        <Loader2 className="h-4.5 w-4.5 animate-spin text-indigo-500" /> Thinking...
                      </div>
                    )}
                  </div>

                  <form onSubmit={handleSendChatMessage} className="flex gap-2 shrink-0">
                    <input
                      type="text"
                      required
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Type your message for AI Librarian..."
                      className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center justify-center shrink-0 shadow-md cursor-pointer"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              )}

              {/* TAB: ATTENDANCE HISTORY */}
              {activeTab === 'attendance' && (
                <div className="space-y-6 animate-fade-in">
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">My Attendance logs</h3>
                  <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-850 text-slate-400 text-[10px] font-black uppercase border-b">
                          <th className="px-6 py-3">Date</th>
                          <th className="px-6 py-3">Shift</th>
                          <th className="px-6 py-3">Check In</th>
                          <th className="px-6 py-3">Check Out</th>
                          <th className="px-6 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-xs">
                        {attendance.map(att => (
                          <tr key={att.id}>
                            <td className="px-6 py-3.5 font-bold">{att.date}</td>
                            <td className="px-6 py-3.5">{att.shift}</td>
                            <td className="px-6 py-3.5 font-semibold text-emerald-600">{att.checkIn}</td>
                            <td className="px-6 py-3.5 text-slate-500">{att.checkOut || 'Active Session'}</td>
                            <td className="px-6 py-3.5">
                              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded text-[10px] uppercase">
                                {att.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB: PAYMENTS HISTORY */}
              {activeTab === 'payments' && (
                <div className="space-y-6 animate-fade-in">
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">Past Payment Transactions</h3>
                  <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-850 text-slate-400 text-[10px] font-black uppercase border-b">
                          <th className="px-6 py-3">Receipt ID</th>
                          <th className="px-6 py-3">Amount Paid</th>
                          <th className="px-6 py-3">Payment Date</th>
                          <th className="px-6 py-3">Method</th>
                          <th className="px-6 py-3 text-center">Download</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-xs">
                        {payments.map(pay => (
                          <tr key={pay.id}>
                            <td className="px-6 py-3.5 font-bold">{pay.id}</td>
                            <td className="px-6 py-3.5 font-black text-indigo-600 dark:text-indigo-400">₹{pay.paidAmount}</td>
                            <td className="px-6 py-3.5">{pay.paymentDate}</td>
                            <td className="px-6 py-3.5">{pay.paymentMethod}</td>
                            <td className="px-6 py-3.5 text-center">
                              <button
                                onClick={() => handlePrintReceipt(pay)}
                                className="p-1.5 rounded-lg border hover:bg-slate-50 text-indigo-600 cursor-pointer"
                              >
                                <Printer className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB: HELP TICKETS DESK */}
              {activeTab === 'tickets' && (
                <div className="grid grid-cols-12 gap-8 animate-fade-in">
                  {/* Create Ticket */}
                  <div className="col-span-12 md:col-span-5 space-y-4">
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Submit New Ticket</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">Request a seat floor transfer, report Wi-Fi lag, water issue, or lock problems. Management is alerted instantly.</p>

                    {ticketSubmitted ? (
                      <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl text-center font-semibold text-xs border border-emerald-100">
                        Ticket submitted successfully! Admin desk is processing your request.
                      </div>
                    ) : (
                      <form onSubmit={handleAddTicketSubmit} className="space-y-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Issue Category</label>
                          <select
                            value={ticketCategory}
                            onChange={(e) => setTicketCategory(e.target.value)}
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-indigo-500"
                          >
                            <option value="Seat Change">Seat Floor Transfer</option>
                            <option value="WiFi Issue">Wi-Fi / Connectivity Issue</option>
                            <option value="Cabin Light">Booths Light / Power Plug</option>
                            <option value="General Suggestion">General Complaint</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Subject</label>
                          <input
                            type="text"
                            required
                            value={ticketSubject}
                            onChange={(e) => setTicketSubject(e.target.value)}
                            placeholder="e.g. WiFi speed drop in 1st Floor"
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Message Detail</label>
                          <textarea
                            required
                            rows={3}
                            value={ticketMessage}
                            onChange={(e) => setTicketMessage(e.target.value)}
                            placeholder="Explain your concern..."
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-indigo-500"
                          ></textarea>
                        </div>
                        <button
                          type="submit"
                          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs"
                        >
                          File Ticket
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Active tickets list */}
                  <div className="col-span-12 md:col-span-7 space-y-4">
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Active Support Enquiries</h4>
                    <div className="space-y-3 max-h-[340px] overflow-y-auto pr-2">
                      {tickets.map(ticket => (
                        <div key={ticket.id} className="p-4 bg-slate-50 dark:bg-slate-850/30 rounded-2xl border border-slate-100 flex justify-between items-start text-xs">
                          <div className="space-y-1">
                            <span className="text-[9px] font-black uppercase bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded">{ticket.category}</span>
                            <h5 className="font-bold text-slate-850 dark:text-white">{ticket.subject}</h5>
                            <p className="text-[10px] text-slate-550 leading-relaxed italic mt-1">"{ticket.message}"</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${
                            ticket.status === 'Open' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                          }`}>
                            {ticket.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
