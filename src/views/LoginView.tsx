/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { dbStore, Student } from '../services/db';
import { Lock, Mail, Sparkles, User, ShieldCheck, ArrowRight, AlertCircle } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (type: 'admin' | 'student', data: Student | null) => void;
  onNavigate: (view: string) => void;
  students: Student[];
}

export default function LoginView({ onLoginSuccess, onNavigate, students }: LoginViewProps) {
  const [loginMode, setLoginMode] = useState<'student' | 'admin'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (loginMode === 'admin') {
      if (email === 'admin@library.com' && password === 'admin123') {
        onLoginSuccess('admin', null);
      } else {
        setErrorMsg('🚨 Invalid credentials. Admin ID: admin@library.com | Pass: admin123');
      }
    } else {
      // Student login
      const foundStudent = students.find(
        (s) => (s.email.toLowerCase() === email.toLowerCase() || s.id === email) && s.passwordHash === password
      );

      if (foundStudent) {
        onLoginSuccess('student', foundStudent);
      } else {
        setErrorMsg('🚨 Invalid email/phone or password. Hint: Check demo profiles on Admin Tab.');
      }
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 py-12 flex items-center justify-center">
      <div className="max-w-md w-full mx-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 p-8 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Adat Study Portal</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs">Verify your security credentials to manage silent booth sessions.</p>
        </div>

        {/* Login Role Toggle tabs */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-150 rounded-2xl">
          <button
            onClick={() => {
              setLoginMode('student');
              setErrorMsg('');
            }}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              loginMode === 'student'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Student Login
          </button>
          <button
            onClick={() => {
              setLoginMode('admin');
              setErrorMsg('');
            }}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              loginMode === 'admin'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Admin Panel
          </button>
        </div>

        {errorMsg && (
          <div className="p-4 bg-red-50 text-red-700 border border-red-100 rounded-xl text-xs font-semibold flex items-center gap-2 animate-pulse">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">
              {loginMode === 'admin' ? 'Admin Username' : 'Student Email / ID'}
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={loginMode === 'admin' ? 'admin@library.com' : 'e.g. student@example.com'}
                className="w-full pl-10 pr-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg shadow-indigo-150 flex items-center justify-center gap-1.5 transition-all"
          >
            Authenticate Portal <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="border-t border-slate-100 dark:border-slate-850 pt-4 text-center">
          <p className="text-[10px] text-slate-400 font-semibold">
            {loginMode === 'student' ? (
              <>
                New student aspirant?{' '}
                <button
                  onClick={() => onNavigate('register')}
                  className="text-indigo-600 hover:underline font-bold cursor-pointer"
                >
                  Create an Account
                </button>
              </>
            ) : (
              'Admin access credentials required.'
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
