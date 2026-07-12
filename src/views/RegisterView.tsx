/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { dbStore, Student, Seat } from '../services/db';
import { User, Shield, CreditCard, Sparkles, CheckCircle2, QrCode, Download, Printer } from 'lucide-react';

interface RegisterViewProps {
  seats: Seat[];
  onRegister: (student: Omit<Student, 'id' | 'registrationDate' | 'expiryDate' | 'membershipStatus'>) => Student | null;
  onNavigate: (view: string) => void;
}

export default function RegisterView({ seats, onRegister, onNavigate }: RegisterViewProps) {
  // Available seats list
  const availableSeats = seats.filter((s) => s.status === 'Available');

  // Input states
  const [fullName, setFullName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsAppNumber, setWhatsAppNumber] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [college, setCollege] = useState('');
  const [occupation, setOccupation] = useState<'Student' | 'Job Aspirant' | 'Working Professional' | 'Other'>('Student');
  const [idProofType, setIdProofType] = useState<'Aadhar' | 'PAN' | 'Driving License' | 'College ID'>('Aadhar');
  const [idProofNumber, setIdProofNumber] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [membershipPlanId, setMembershipPlanId] = useState('plan-monthly');
  const [preferredSeat, setPreferredSeat] = useState('');
  const [preferredShift, setPreferredShift] = useState<'Morning (6 AM - 12 PM)' | 'Afternoon (12 PM - 6 PM)' | 'Evening (6 PM - 12 AM)' | 'Night (12 AM - 6 AM)' | 'Full Day'>('Morning (6 AM - 12 PM)');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'Cash' | 'NetBanking'>('UPI');
  const [joiningDate, setJoiningDate] = useState(new Date().toISOString().split('T')[0]);
  const [password, setPassword] = useState('');
  const [photo, setPhoto] = useState('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'); // standard avatar fallback

  // State after success
  const [registeredStudent, setRegisteredStudent] = useState<Student | null>(null);
  const [selectedFloorForMap, setSelectedFloorForMap] = useState<'Ground Floor' | 'First Floor' | 'Second Floor'>('Ground Floor');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !preferredSeat || !password) return;

    const studentData = {
      photo,
      fullName,
      fatherName,
      mobileNumber,
      whatsAppNumber,
      email,
      address,
      college,
      occupation,
      idProofType,
      idProofNumber,
      emergencyContact,
      membershipPlanId,
      preferredSeat,
      preferredShift,
      paymentMethod,
      joiningDate,
      passwordHash: password,
    };

    const newStudent = onRegister(studentData);
    if (newStudent) {
      setRegisteredStudent(newStudent);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (registeredStudent) {
    const qrData = `LUM-ID:${registeredStudent.id}|SEAT:${registeredStudent.preferredSeat}|PLAN:${registeredStudent.membershipPlanId}`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrData)}`;

    return (
      <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 py-12 flex items-center justify-center">
        <div className="max-w-xl w-full mx-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8 shadow-2xl space-y-6 text-center animate-fade-in relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-50 dark:shadow-none">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-4">Registration Completed!</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Your seat has been reserved. Please collect your physical entry card at the reception.</p>
          </div>

          {/* ID CARD GRAPHIC */}
          <div className="bg-gradient-to-br from-indigo-900 to-purple-950 text-white rounded-3xl p-6 text-left relative overflow-hidden shadow-lg border border-white/10 mx-auto max-w-sm">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="font-black text-sm tracking-wide">LUMINA LIBRARY</p>
                <p className="text-[9px] text-indigo-300 uppercase tracking-widest">Focus & Silence Hub</p>
              </div>
              <span className="bg-emerald-500 text-slate-950 font-black text-[9px] uppercase px-2 py-0.5 rounded-full">ACTIVE</span>
            </div>

            <div className="flex gap-4">
              <img src={registeredStudent.photo} alt={registeredStudent.fullName} className="w-16 h-16 rounded-xl object-cover border border-white/20" />
              <div className="space-y-1 text-xs">
                <p className="font-extrabold text-sm">{registeredStudent.fullName}</p>
                <p className="text-[10px] text-slate-300"><strong>ID:</strong> {registeredStudent.id}</p>
                <p className="text-[10px] text-slate-300"><strong>Seat:</strong> {registeredStudent.preferredSeat} ({registeredStudent.preferredShift.split(' ')[0]})</p>
                <p className="text-[10px] text-indigo-300"><strong>Plan:</strong> {registeredStudent.membershipPlanId.replace('plan-', '').toUpperCase()}</p>
                <p className="text-[10px] text-slate-400"><strong>Expires:</strong> {registeredStudent.expiryDate}</p>
              </div>
            </div>

            <div className="flex justify-between items-end mt-6">
              <div className="text-[8px] text-slate-400">
                <p>Noida Sector 62 Center</p>
                <p>24x7 Entry Enabled</p>
              </div>
              {/* QR Code image overlay */}
              <div className="w-12 h-12 bg-white p-1 rounded-lg">
                <img src={qrUrl} alt="QR Code" className="w-full h-full" />
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-indigo-500/20 rounded-full blur-xl"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-1.5 py-3 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-xs cursor-pointer transition-colors"
            >
              <Printer className="h-4 w-4" /> Print ID Card
            </button>
            <button
              onClick={() => onNavigate('profile')}
              className="flex items-center justify-center gap-1.5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs cursor-pointer shadow-md transition-colors"
            >
              Go to My Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-900/30 mb-3">
            <Sparkles className="h-4 w-4" /> Online Portal Registration
          </span>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Reserve Your Silent Cabin</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Please provide accurate details to generate your digital entry card and secure smart access credentials.</p>
        </div>

        {/* Form panel */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step Header */}
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4 mb-2">
              <div className="w-8 h-8 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center font-bold text-sm">1</div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Personal & Contact Credentials</h3>
            </div>

            {/* Profile Avatar Mock */}
            <div className="flex items-center gap-4 flex-wrap">
              <img src={photo} alt="Avatar" className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-100 dark:border-slate-800" />
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Avatar / Student Photo URL</label>
                <input
                  type="text"
                  value={photo}
                  onChange={(e) => setPhoto(e.target.value)}
                  placeholder="Paste direct image link"
                  className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white w-64 md:w-80"
                />
                <p className="text-[9px] text-slate-400 mt-1">Default mock avatar loaded. Paste any Unsplash portrait URL if desired.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Student full name"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Father Name *</label>
                <input
                  type="text"
                  required
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  placeholder="Father's full name"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="10-digit phone"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">WhatsApp Number *</label>
                <input
                  type="tel"
                  required
                  value={whatsAppNumber}
                  onChange={(e) => setWhatsAppNumber(e.target.value)}
                  placeholder="WhatsApp number"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Emergency Contact *</label>
                <input
                  type="text"
                  required
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  placeholder="e.g. Father: 98765xxxxx"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">College / Institution</label>
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="Current college"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Occupation</label>
                <select
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value as any)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                >
                  <option value="Student">Student</option>
                  <option value="Job Aspirant">Job Aspirant</option>
                  <option value="Working Professional">Working Professional</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Permanent Address</label>
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Complete correspondence postal address"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
              ></textarea>
            </div>

            {/* Step Header */}
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pt-4 pb-4 mb-2">
              <div className="w-8 h-8 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center font-bold text-sm">2</div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Identity & Verification</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">ID Proof Type</label>
                <select
                  value={idProofType}
                  onChange={(e) => setIdProofType(e.target.value as any)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                >
                  <option value="Aadhar">Aadhar Card</option>
                  <option value="PAN">PAN Card</option>
                  <option value="Driving License">Driving License</option>
                  <option value="College ID">College ID</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">ID Document Number *</label>
                <input
                  type="text"
                  required
                  value={idProofNumber}
                  onChange={(e) => setIdProofNumber(e.target.value)}
                  placeholder="Document identification number"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
            </div>

            {/* Step Header */}
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pt-4 pb-4 mb-2">
              <div className="w-8 h-8 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center font-bold text-sm">3</div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Workspace & Membership Configuration</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Membership Plan *</label>
                <select
                  value={membershipPlanId}
                  onChange={(e) => setMembershipPlanId(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                >
                  <option value="plan-monthly">Monthly (₹800)</option>
                  <option value="plan-quarterly">Quarterly (₹2200)</option>
                  <option value="plan-halfyear">Half-Yearly (₹4200)</option>
                  <option value="plan-yearly">Yearly (₹8000)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Preferred Shift *</label>
                <select
                  value={preferredShift}
                  onChange={(e) => setPreferredShift(e.target.value as any)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                >
                  <option value="Morning (6 AM - 12 PM)">Morning (6 AM - 12 PM)</option>
                  <option value="Afternoon (12 PM - 6 PM)">Afternoon (12 PM - 6 PM)</option>
                  <option value="Evening (6 PM - 12 AM)">Evening (6 PM - 12 AM)</option>
                  <option value="Night (12 AM - 6 AM)">Night (12 AM - 6 AM)</option>
                  <option value="Full Day">Full Day (24 Hrs)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Select Free Seat *</label>
                <select
                  required
                  value={preferredSeat}
                  onChange={(e) => setPreferredSeat(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                >
                  <option value="">-- Choose Seat --</option>
                  {availableSeats.map((seat) => (
                    <option key={seat.id} value={seat.seatNumber}>
                      {seat.seatNumber} ({seat.section.replace(' Section', '')})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Visual Interactive Seat Floor Plan */}
            <div className="bg-slate-50 dark:bg-slate-950/60 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/80">
              <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
                <div>
                  <h4 className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400">Interactive Seat Map</h4>
                  <p className="text-[10px] text-slate-400">Click on any green <strong className="text-emerald-500">Khali</strong> seat below to select it instantly.</p>
                </div>

                {/* Map Floor Selector */}
                <div className="flex gap-1 p-0.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200/50 dark:border-slate-800/50">
                  {(['Ground Floor', 'First Floor', 'Second Floor'] as const).map((floor) => (
                    <button
                      type="button"
                      key={floor}
                      onClick={() => setSelectedFloorForMap(floor)}
                      className={`px-2.5 py-1 text-[9px] font-black rounded-md transition-all cursor-pointer uppercase ${
                        selectedFloorForMap === floor
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {floor.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Map Legend */}
              <div className="flex flex-wrap gap-3 items-center pb-4 mb-4 border-b border-slate-200/40 dark:border-slate-800/60 text-[9px] font-bold uppercase tracking-wider">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-emerald-500/20 border border-emerald-300 rounded"></span>
                  <span className="text-slate-500 dark:text-slate-400">Khali / Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-slate-200 dark:bg-slate-800 border border-slate-300/60 dark:border-slate-700 rounded"></span>
                  <span className="text-slate-500 dark:text-slate-400">Booked / Occupied</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-indigo-600 rounded"></span>
                  <span className="text-slate-500 dark:text-slate-400">Selected By You</span>
                </div>
              </div>

              {/* Grid Layout */}
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                {seats
                  .filter((s) => s.floor === selectedFloorForMap)
                  .map((seat) => {
                    const isAvailable = seat.status === 'Available';
                    const isSelected = preferredSeat === seat.seatNumber;
                    const isOccupied = seat.status === 'Occupied' || seat.status === 'Reserved';
                    const isMaintenance = seat.status === 'Maintenance';

                    return (
                      <button
                        type="button"
                        key={seat.id}
                        disabled={!isAvailable}
                        onClick={() => setPreferredSeat(seat.seatNumber)}
                        className={`p-2 rounded-xl text-center border transition-all flex flex-col items-center justify-center h-12 cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 border-indigo-700 text-white shadow-md shadow-indigo-600/10 scale-105 font-bold'
                            : isAvailable
                            ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/50 dark:hover:bg-emerald-950/40'
                            : isMaintenance
                            ? 'bg-slate-100 dark:bg-slate-900/40 border-dashed border-slate-300 dark:border-slate-800 text-slate-400 cursor-not-allowed text-[8px]'
                            : 'bg-slate-200/50 dark:bg-slate-900 border-slate-300/40 dark:border-slate-800/80 text-slate-400/80 cursor-not-allowed'
                        }`}
                      >
                        <span className="text-[10px] font-black">{seat.seatNumber}</span>
                        <span className="text-[7px] uppercase font-black tracking-widest mt-0.5">
                          {isSelected ? 'Mine' : isAvailable ? 'Khali' : isMaintenance ? 'Block' : 'Booked'}
                        </span>
                      </button>
                    );
                  })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as any)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                >
                  <option value="UPI">UPI / QR Scan</option>
                  <option value="Card">Debit/Credit Card</option>
                  <option value="Cash">Cash Deposit</option>
                  <option value="NetBanking">Net Banking</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Joining Date</label>
                <input
                  type="date"
                  value={joiningDate}
                  onChange={(e) => setJoiningDate(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Account Password *</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create secure login password"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white font-black text-xs tracking-wider uppercase cursor-pointer shadow-lg shadow-indigo-250 transition-all"
              >
                Complete Reservation & Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
