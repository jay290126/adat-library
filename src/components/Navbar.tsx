/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, User, LogOut, Sun, Moon, Menu, X, CheckCircle, HelpCircle } from 'lucide-react';
import { Student } from '../services/db';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  currentUser: { type: 'admin' | 'student' | null; data: Student | null };
  onLogout: () => void;
  availableSeats: number;
}

export default function Navbar({
  currentView,
  onNavigate,
  theme,
  onToggleTheme,
  currentUser,
  onLogout,
  availableSeats,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'membership', label: 'Memberships' },
  ];

  const handleNav = (viewId: string) => {
    onNavigate(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNav('home')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 dark:shadow-none">
              <BookOpen className="h-5 w-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 dark:from-indigo-400 dark:to-purple-400">
              Adat Library
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`font-medium text-sm transition-colors cursor-pointer py-1 border-b-2 ${
                  currentView === item.id
                    ? 'text-indigo-600 dark:text-indigo-400 border-indigo-600 dark:border-indigo-400'
                    : 'text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 border-transparent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Side Controls */}
          <div className="hidden md:flex items-center gap-4">
            {/* Live Counter */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/30 rounded-full">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {availableSeats} Seats Available
              </span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer transition-colors"
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>

            {/* Auth Buttons */}
            {currentUser.type ? (
              <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/50 p-1.5 pl-3 pr-1.5 rounded-full border border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {currentUser.type === 'admin' ? 'Admin Panel' : currentUser.data?.fullName.split(' ')[0]}
                </span>
                <button
                  onClick={() => handleNav(currentUser.type === 'admin' ? 'admin' : 'profile')}
                  className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white cursor-pointer shadow-md"
                >
                  <User className="h-4 w-4" />
                </button>
                <button
                  onClick={onLogout}
                  className="p-1.5 text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNav('login')}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 cursor-pointer"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNav('register')}
                  className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 rounded-xl cursor-pointer shadow-lg shadow-indigo-100 dark:shadow-none"
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Buttons */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-5.5 w-5.5" /> : <Sun className="h-5.5 w-5.5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 px-4 pt-2 pb-6 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-4 py-2.5 rounded-xl text-base font-semibold ${
                currentView === item.id
                  ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900/50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="border-t border-slate-100 dark:border-slate-800 my-4 pt-4 px-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Available Seats:</span>
              <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                {availableSeats} / 120
              </span>
            </div>
            {currentUser.type ? (
              <div className="space-y-2">
                <button
                  onClick={() => handleNav(currentUser.type === 'admin' ? 'admin' : 'profile')}
                  className="w-full text-center px-4 py-2.5 rounded-xl text-base font-bold text-white bg-indigo-600"
                >
                  {currentUser.type === 'admin' ? 'Admin Dashboard' : 'My Profile'}
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center px-4 py-2.5 rounded-xl text-base font-bold text-red-500 border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/20"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleNav('login')}
                  className="text-center px-4 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-700 dark:text-slate-300 font-semibold"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNav('register')}
                  className="text-center px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold shadow-md"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
