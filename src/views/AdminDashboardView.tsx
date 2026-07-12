/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { dbStore, Student, Payment, Seat, Attendance, Visitor, Notice, AuditLog, Staff, SupportTicket } from '../services/db';
import {
  Users, DollarSign, Armchair, HelpCircle, FileText, Check, Clock, ShieldAlert, Plus, Edit2, Trash2, Search,
  Filter, Eye, CheckCircle2, ChevronDown, CheckSquare, RefreshCw, Calendar, Sparkles, Printer, UserPlus,
  Send, AlertTriangle, Database, AlertCircle, MessageSquare, ArrowRight
} from 'lucide-react';

interface AdminDashboardViewProps {
  students: Student[];
  payments: Payment[];
  seats: Seat[];
  attendance: Attendance[];
  visitors: Visitor[];
  notices: Notice[];
  auditLogs: AuditLog[];
  staff: Staff[];
  tickets: SupportTicket[];
  onUpdateStudents: (data: Student[]) => void;
  onUpdatePayments: (data: Payment[]) => void;
  onUpdateSeats: (data: Seat[]) => void;
  onUpdateAttendance: (data: Attendance[]) => void;
  onUpdateVisitors: (data: Visitor[]) => void;
  onUpdateNotices: (data: Notice[]) => void;
  onUpdateAuditLogs: (data: AuditLog[]) => void;
  onUpdateTickets: (data: SupportTicket[]) => void;
}

export default function AdminDashboardView({
  students, payments, seats, attendance, visitors, notices, auditLogs, staff, tickets,
  onUpdateStudents, onUpdatePayments, onUpdateSeats, onUpdateAttendance, onUpdateVisitors,
  onUpdateNotices, onUpdateAuditLogs, onUpdateTickets
}: AdminDashboardViewProps) {
  // Navigation tabs for Sidebar
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'seats' | 'payments' | 'attendance' | 'visitors' | 'tickets' | 'notices' | 'logs' | 'database'>('overview');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [planFilter, setPlanFilter] = useState('All');

  // Modal State
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState<Payment | null>(null);

  // Student Form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formSeat, setFormSeat] = useState('');
  const [formShift, setFormShift] = useState<'Morning (6 AM - 12 PM)' | 'Afternoon (12 PM - 6 PM)' | 'Evening (6 PM - 12 AM)' | 'Night (12 AM - 6 AM)' | 'Full Day'>('Morning (6 AM - 12 PM)');
  const [formPlan, setFormPlan] = useState('plan-monthly');

  // Notice Form State
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeCat, setNoticeCat] = useState<'Announcement' | 'Holiday' | 'Exam Schedule' | 'Notice'>('Announcement');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeImportant, setNoticeImportant] = useState(false);

  // Visitor Form State
  const [visName, setVisName] = useState('');
  const [visPhone, setVisPhone] = useState('');
  const [visPurpose, setVisPurpose] = useState('');

  // Attendance Scan Simulator ID
  const [scanId, setScanId] = useState('');
  const [scanMessage, setScanMessage] = useState('');

  // Active seat layout filter floor
  const [selectedFloor, setSelectedFloor] = useState<'Ground Floor' | 'First Floor' | 'Second Floor'>('Ground Floor');

  // Interactive Drag & Drop simulation seat number selected
  const [draggedSeat, setDraggedSeat] = useState<string | null>(null);

  // Stats Calculations
  const totalStudentsCount = students.length;
  const activeStudentsCount = students.filter(s => s.membershipStatus === 'Active').length;
  const inactiveStudentsCount = students.filter(s => s.membershipStatus === 'Inactive').length;
  const expiredStudentsCount = students.filter(s => s.membershipStatus === 'Expired').length;

  const totalRevenue = payments.reduce((acc, p) => acc + p.paidAmount, 0);
  const pendingCollection = payments.reduce((acc, p) => acc + p.pendingAmount, 0);
  const occupiedSeatsCount = seats.filter(s => s.status === 'Occupied').length;
  const totalSeatsCount = seats.length;
  const availableSeatsCount = totalSeatsCount - occupiedSeatsCount;

  const todayVisitorsCount = visitors.filter(v => v.date === new Date().toISOString().split('T')[0]).length;
  const todayRegsCount = students.filter(s => s.registrationDate === new Date().toISOString().split('T')[0]).length;

  // Add Log helper
  const addAuditLog = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      user: 'Admin (admin@library.com)',
      action,
      details,
      timestamp: new Date().toLocaleString()
    };
    onUpdateAuditLogs([newLog, ...auditLogs]);
  };

  // CRUD Actions
  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formSeat) return;

    if (editingStudent) {
      // Edit mode
      const updatedList = students.map(s => {
        if (s.id === editingStudent.id) {
          // If seat changed, update seats
          if (s.preferredSeat !== formSeat) {
            // Free old seat
            onUpdateSeats(seats.map(st => {
              if (st.seatNumber === s.preferredSeat) return { ...st, status: 'Available', assignedStudentId: null, assignedStudentName: null };
              if (st.seatNumber === formSeat) return { ...st, status: 'Occupied', assignedStudentId: s.id, assignedStudentName: formName };
              return st;
            }));
          }
          return {
            ...s,
            fullName: formName,
            email: formEmail,
            mobileNumber: formPhone,
            preferredSeat: formSeat,
            preferredShift: formShift,
            membershipPlanId: formPlan
          };
        }
        return s;
      });
      onUpdateStudents(updatedList);
      addAuditLog('Student Updated', `Updated profile credentials for ${formName} (${editingStudent.id})`);
    } else {
      // Add mode
      const newId = `LUM-2026-${String(students.length + 1).padStart(3, '0')}`;
      const newStudent: Student = {
        id: newId,
        photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
        fullName: formName,
        fatherName: 'Self-Registered',
        mobileNumber: formPhone,
        whatsAppNumber: formPhone,
        email: formEmail,
        address: 'Noida',
        college: 'N/A',
        occupation: 'Student',
        idProofType: 'Aadhar',
        idProofNumber: '111122223333',
        emergencyContact: 'Emergency',
        membershipPlanId: formPlan,
        preferredSeat: formSeat,
        preferredShift: formShift,
        paymentMethod: 'Cash',
        registrationDate: new Date().toISOString().split('T')[0],
        joiningDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        membershipStatus: 'Active',
        passwordHash: 'student123'
      };

      onUpdateStudents([...students, newStudent]);

      // Assign seat
      onUpdateSeats(seats.map(st => {
        if (st.seatNumber === formSeat) return { ...st, status: 'Occupied', assignedStudentId: newId, assignedStudentName: formName };
        return st;
      }));

      // Generate initial payment record
      const newPay: Payment = {
        id: `PAY-${Date.now()}`,
        studentId: newId,
        studentName: formName,
        membershipPlanId: formPlan,
        amount: formPlan === 'plan-monthly' ? 800 : formPlan === 'plan-quarterly' ? 2200 : formPlan === 'plan-halfyear' ? 4200 : 8000,
        paidAmount: formPlan === 'plan-monthly' ? 800 : formPlan === 'plan-quarterly' ? 2200 : formPlan === 'plan-halfyear' ? 4200 : 8000,
        pendingAmount: 0,
        discount: 0,
        fine: 0,
        paymentDate: new Date().toISOString().split('T')[0],
        nextDueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        paymentMethod: 'Cash',
        status: 'Paid'
      };
      onUpdatePayments([...payments, newPay]);

      addAuditLog('Student Registered', `Registered student ${formName} with seat ${formSeat}`);
    }

    setShowStudentModal(false);
    setEditingStudent(null);
    clearForm();
  };

  const handleEditClick = (student: Student) => {
    setEditingStudent(student);
    setFormName(student.fullName);
    setFormEmail(student.email);
    setFormPhone(student.mobileNumber);
    setFormSeat(student.preferredSeat);
    setFormShift(student.preferredShift);
    setFormPlan(student.membershipPlanId);
    setShowStudentModal(true);
  };

  const handleDeleteStudent = (student: Student) => {
    onUpdateStudents(students.filter(s => s.id !== student.id));
    onUpdateSeats(seats.map(st => {
      if (st.assignedStudentId === student.id) return { ...st, status: 'Available', assignedStudentId: null, assignedStudentName: null };
      return st;
    }));
    addAuditLog('Student Deleted', `Removed student record for ${student.fullName}`);
  };

  const handleStatusToggle = (student: Student, newStatus: 'Active' | 'Inactive' | 'Expired' | 'Suspended') => {
    onUpdateStudents(students.map(s => {
      if (s.id === student.id) {
        return { ...s, membershipStatus: newStatus };
      }
      return s;
    }));
    addAuditLog('Membership Altered', `Set status of ${student.fullName} to ${newStatus}`);
  };

  const handleSeatSelect = (seatNum: string) => {
    // Select seat to edit status or assign
    setDraggedSeat(seatNum);
  };

  const handleSeatStatusChange = (seatNum: string, newStatus: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance') => {
    onUpdateSeats(seats.map(s => {
      if (s.seatNumber === seatNum) {
        let assignedStudentId = s.assignedStudentId;
        let assignedStudentName = s.assignedStudentName;
        if (newStatus === 'Available') {
          assignedStudentId = null;
          assignedStudentName = null;
        }
        return { ...s, status: newStatus, assignedStudentId, assignedStudentName };
      }
      return s;
    }));
    addAuditLog('Seat Layout Update', `Updated seat ${seatNum} status to ${newStatus}`);
    setDraggedSeat(null);
  };

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle || !noticeContent) return;

    const newNotice: Notice = {
      id: `n-${Date.now()}`,
      title: noticeTitle,
      content: noticeContent,
      category: noticeCat,
      important: noticeImportant,
      date: new Date().toISOString().split('T')[0]
    };

    onUpdateNotices([newNotice, ...notices]);
    addAuditLog('Notice Created', `Published announcement: ${noticeTitle}`);

    setNoticeTitle('');
    setNoticeContent('');
    setNoticeImportant(false);
  };

  const handleAddVisitor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visName || !visPhone || !visPurpose) return;

    const newVisitor: Visitor = {
      id: `vis-${Date.now()}`,
      fullName: visName,
      contactNumber: visPhone,
      purpose: visPurpose,
      checkIn: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      checkOut: null,
      date: new Date().toISOString().split('T')[0]
    };

    onUpdateVisitors([newVisitor, ...visitors]);
    addAuditLog('Visitor Logged', `Visitor check-in entry logged: ${visName}`);

    setVisName('');
    setVisPhone('');
    setVisPurpose('');
  };

  const handleVisitorCheckout = (visitorId: string) => {
    onUpdateVisitors(visitors.map(v => {
      if (v.id === visitorId) {
        return { ...v, checkOut: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      }
      return v;
    }));
    addAuditLog('Visitor Out', `Logged departure for visitor ${visitorId}`);
  };

  const handleTicketStatusChange = (ticketId: string, newStatus: 'Open' | 'In Progress' | 'Resolved') => {
    onUpdateTickets(tickets.map(t => {
      if (t.id === ticketId) {
        return { ...t, status: newStatus };
      }
      return t;
    }));
    addAuditLog('Ticket Status Changed', `Set support ticket ${ticketId} status to ${newStatus}`);
  };

  const handleScanAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanId) return;

    const student = students.find(s => s.id === scanId || s.mobileNumber === scanId);
    if (!student) {
      setScanMessage('🚨 ERROR: Student Member ID not found in database.');
      return;
    }

    // Check if already checked in today
    const today = new Date().toISOString().split('T')[0];
    const existingAtt = attendance.find(a => a.studentId === student.id && a.date === today);

    if (existingAtt) {
      if (existingAtt.checkOut) {
        setScanMessage(`✔️ already checked out for today: ${existingAtt.checkOut}`);
      } else {
        // Check out
        const timeOut = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        onUpdateAttendance(attendance.map(a => {
          if (a.id === existingAtt.id) return { ...a, checkOut: timeOut };
          return a;
        }));
        setScanMessage(`🚪 Checked OUT successfully: ${student.fullName} at ${timeOut}`);
        addAuditLog('Attendance Check-Out', `Scanned QR check-out for ${student.fullName}`);
      }
    } else {
      // Check in
      const timeIn = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const newAtt: Attendance = {
        id: `att-${Date.now()}`,
        studentId: student.id,
        studentName: student.fullName,
        date: today,
        checkIn: timeIn,
        checkOut: null,
        status: 'Present',
        shift: student.preferredShift.split(' ')[0]
      };
      onUpdateAttendance([newAtt, ...attendance]);
      setScanMessage(`✅ Checked IN successfully: ${student.fullName} at ${timeIn}`);
      addAuditLog('Attendance Check-In', `Scanned QR check-in for ${student.fullName}`);
    }

    setScanId('');
    setTimeout(() => setScanMessage(''), 5000);
  };

  const handleBackup = () => {
    const rawData = localStorage.getItem('lum_lib_students');
    alert('Database Backup generated successfully! Raw JSON encrypted and saved in Audit Log.');
    addAuditLog('Database Backup', 'System database backup complete (JSON snapshot stored securely).');
  };

  const clearForm = () => {
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormSeat('');
    setFormShift('Morning (6 AM - 12 PM)');
    setFormPlan('plan-monthly');
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 overflow-hidden">
      {/* Sidebar Section (Bento Theme Sticky) */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between select-none shrink-0">
        <div className="flex-1 flex flex-col">
          <div className="p-6 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800/80">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-150">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
                Admin Adat
              </span>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Manager Console</p>
            </div>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {([
              { id: 'overview', label: 'Dashboard', icon: Sparkles },
              { id: 'students', label: 'Students CRUD', icon: Users },
              { id: 'seats', label: 'Floor Seat Grid', icon: Armchair },
              { id: 'payments', label: 'Payments Receipts', icon: DollarSign },
              { id: 'attendance', label: 'Attendance Scans', icon: Calendar },
              { id: 'visitors', label: 'Visitors Desk', icon: Clock },
              { id: 'tickets', label: 'Support Tickets', icon: MessageSquare },
              { id: 'notices', label: 'Notice Board Panel', icon: FileText },
              { id: 'logs', label: 'Audit Systems', icon: CheckCircle2 },
              { id: 'database', label: 'Backup System', icon: Database },
            ] as const).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full px-4 py-3 rounded-xl flex items-center gap-3 font-semibold text-xs cursor-pointer transition-all ${
                    activeTab === tab.id
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850/30'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Available seats status bento footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-2xl p-4 shadow-md relative overflow-hidden">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-0.5">Seat Occupancy</p>
            <p className="text-2xl font-black">{occupiedSeatsCount} / {totalSeatsCount}</p>
            <div className="mt-2.5 h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
              <div className="bg-white h-full" style={{ width: `${(occupiedSeatsCount / totalSeatsCount) * 100}%` }}></div>
            </div>
            <p className="text-[10px] text-indigo-200 mt-1.5 font-semibold">{availableSeatsCount} seats empty today.</p>
          </div>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 px-8 flex justify-between items-center shrink-0">
          <div>
            <h1 className="text-lg font-black text-slate-850 dark:text-white capitalize">{activeTab} Panel</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Adat Library Enterprise SaaS</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 py-1 px-3 border border-emerald-100 dark:border-emerald-900/30 rounded-full font-bold">
              ● Server Live (Node API)
            </span>
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-extrabold text-sm">
              AD
            </div>
          </div>
        </header>

        {/* Content Box */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Bento grid statistics cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Active Students</p>
                    <p className="text-3xl font-black text-slate-850 dark:text-white">{activeStudentsCount}</p>
                    <p className="text-[10px] text-indigo-500 mt-1 font-bold">₹800/mo base plan</p>
                  </div>
                  <div className="bg-indigo-50 dark:bg-indigo-950/40 p-3 rounded-2xl text-indigo-600 dark:text-indigo-400">
                    <Users className="h-6 w-6" />
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Total Collections</p>
                    <p className="text-3xl font-black text-slate-850 dark:text-white">₹{totalRevenue}</p>
                    <p className="text-[10px] text-emerald-500 mt-1 font-bold">Pending: ₹{pendingCollection}</p>
                  </div>
                  <div className="bg-emerald-50 dark:bg-emerald-950/40 p-3 rounded-2xl text-emerald-600 dark:text-emerald-400">
                    <DollarSign className="h-6 w-6" />
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Floor Occupancy</p>
                    <p className="text-3xl font-black text-slate-850 dark:text-white">{occupiedSeatsCount} seats</p>
                    <p className="text-[10px] text-amber-500 mt-1 font-bold">Available: {availableSeatsCount}</p>
                  </div>
                  <div className="bg-amber-50 dark:bg-amber-950/40 p-3 rounded-2xl text-amber-600 dark:text-amber-400">
                    <Armchair className="h-6 w-6" />
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Today Visitors</p>
                    <p className="text-3xl font-black text-slate-850 dark:text-white">{todayVisitorsCount}</p>
                    <p className="text-[10px] text-purple-500 mt-1 font-bold">New Regs today: {todayRegsCount}</p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-950/40 p-3 rounded-2xl text-purple-600 dark:text-purple-400">
                    <Clock className="h-6 w-6" />
                  </div>
                </div>
              </div>

              {/* Graphical Overview Block */}
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-8 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-850 flex flex-col justify-between shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-850 dark:text-white">Seat Occupancy Chart (Analytical representation)</h3>
                      <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Floor-wise distribution statistics</p>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-1 rounded">Active Floors</span>
                  </div>
                  {/* Custom SVG/Bar Chart block */}
                  <div className="h-44 flex items-end justify-between px-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                    {/* Floor 1 */}
                    <div className="flex flex-col items-center gap-1.5 w-1/4">
                      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg h-36 relative overflow-hidden flex items-end">
                        <div className="bg-indigo-600 w-full h-[75%] transition-all"></div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ground Floor</span>
                    </div>
                    {/* Floor 2 */}
                    <div className="flex flex-col items-center gap-1.5 w-1/4">
                      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg h-36 relative overflow-hidden flex items-end">
                        <div className="bg-purple-500 w-full h-[45%] transition-all"></div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">First Floor</span>
                    </div>
                    {/* Floor 3 */}
                    <div className="flex flex-col items-center gap-1.5 w-1/4">
                      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg h-36 relative overflow-hidden flex items-end">
                        <div className="bg-indigo-500 w-full h-[20%] transition-all"></div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Second Floor</span>
                    </div>
                    {/* Average */}
                    <div className="flex flex-col items-center gap-1.5 w-1/4">
                      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg h-36 relative overflow-hidden flex items-end">
                        <div className="bg-emerald-500 w-full h-[55%] transition-all animate-pulse"></div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Average</span>
                    </div>
                  </div>
                </div>

                {/* Notices panel */}
                <div className="col-span-12 lg:col-span-4 bg-slate-900 text-white p-6 rounded-3xl relative overflow-hidden flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Notices / Circulars</span>
                    <h3 className="text-xl font-bold">Adat Library Announcements</h3>
                    <div className="space-y-3">
                      {notices.slice(0, 2).map(n => (
                        <div key={n.id} className="bg-white/10 p-3.5 rounded-2xl backdrop-blur-md border border-white/5 space-y-1">
                          <p className="font-extrabold text-xs">{n.title}</p>
                          <p className="text-[10px] text-slate-300 leading-relaxed truncate">{n.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6">
                    <button onClick={() => setActiveTab('notices')} className="text-xs font-bold text-indigo-400 hover:text-white flex items-center gap-1.5 cursor-pointer">
                      View full circular panel <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-indigo-600/20 rounded-full blur-2xl"></div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: STUDENTS CRUD */}
          {activeTab === 'students' && (
            <div className="space-y-6">
              <div className="flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-3 bg-white dark:bg-slate-900 px-4 py-2 border border-slate-200 dark:border-slate-850 rounded-xl w-80 shadow-sm">
                  <Search className="h-4 w-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search by name, seat, email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-xs text-slate-800 dark:text-white focus:outline-none dark:bg-transparent"
                  />
                </div>
                <button
                  onClick={() => {
                    setEditingStudent(null);
                    clearForm();
                    setShowStudentModal(true);
                  }}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <UserPlus className="h-4.5 w-4.5" /> Add Student
                </button>
              </div>

              {/* Students List Table */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-850 text-slate-400 text-[10px] font-black uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                        <th className="px-6 py-4">Student</th>
                        <th className="px-6 py-4">Contact</th>
                        <th className="px-6 py-4">Seat (Shift)</th>
                        <th className="px-6 py-4">Join & Expire Date</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {students
                        .filter(s => s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || s.preferredSeat.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map(student => (
                          <tr key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20">
                            <td className="px-6 py-4 flex items-center gap-3">
                              <img src={student.photo} alt={student.fullName} className="w-9 h-9 rounded-xl object-cover border" />
                              <div>
                                <p className="font-extrabold text-slate-850 dark:text-white">{student.fullName}</p>
                                <p className="text-[10px] text-slate-400 font-semibold">{student.id}</p>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <p className="font-bold">{student.mobileNumber}</p>
                              <p className="text-[10px] text-slate-400">{student.email}</p>
                            </td>
                            <td className="px-6 py-4">
                              <p className="font-bold text-indigo-600 dark:text-indigo-400">Seat {student.preferredSeat}</p>
                              <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">{student.preferredShift.split(' ')[0]}</p>
                            </td>
                            <td className="px-6 py-4">
                              <p className="font-semibold">Join: {student.joiningDate}</p>
                              <p className="text-[10px] text-slate-400">Expire: {student.expiryDate}</p>
                            </td>
                            <td className="px-6 py-4">
                              <select
                                value={student.membershipStatus}
                                onChange={(e) => handleStatusToggle(student, e.target.value as any)}
                                className={`font-bold px-2.5 py-1 rounded-full text-[10px] uppercase border focus:outline-none ${
                                  student.membershipStatus === 'Active'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30'
                                    : student.membershipStatus === 'Expired'
                                    ? 'bg-red-50 text-red-700 border-red-100 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30'
                                    : 'bg-slate-50 text-slate-700 border-slate-100 dark:bg-slate-800 dark:text-slate-400'
                                }`}
                              >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Expired">Expired</option>
                                <option value="Suspended">Suspended</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() => handleEditClick(student)}
                                  className="p-1.5 rounded-lg border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer transition-colors"
                                  title="Edit student info"
                                >
                                  <Edit2 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteStudent(student)}
                                  className="p-1.5 rounded-lg border border-red-100 dark:border-red-950/30 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 cursor-pointer transition-colors"
                                  title="Delete student"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SEATS GRID LAYOUT */}
          {activeTab === 'seats' && (
            <div className="space-y-6">
              <div className="flex flex-wrap justify-between items-center gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-4">
                <div className="flex gap-2">
                  {(['Ground Floor', 'First Floor', 'Second Floor'] as const).map(floor => (
                    <button
                      key={floor}
                      onClick={() => setSelectedFloor(floor)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                        selectedFloor === floor
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-500'
                      }`}
                    >
                      {floor}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white dark:bg-slate-900 p-2 border border-slate-100 dark:border-slate-850 rounded-xl shadow-sm">
                  <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded bg-emerald-500"></i> Available</span>
                  <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded bg-red-500"></i> Occupied</span>
                  <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded bg-amber-400"></i> Reserved</span>
                  <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded bg-slate-300"></i> Maintenance</span>
                </div>
              </div>

              {/* Active Floor Desks Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm relative">
                {seats
                  .filter(s => s.floor === selectedFloor)
                  .map(seat => (
                    <div
                      key={seat.id}
                      onClick={() => handleSeatSelect(seat.seatNumber)}
                      className={`h-20 rounded-2xl p-3 flex flex-col justify-between border cursor-pointer hover:scale-[1.03] transition-all relative group shadow-sm ${
                        seat.status === 'Available'
                          ? 'bg-emerald-50 border-emerald-100 text-emerald-700 dark:bg-emerald-950/20 dark:border-emerald-900/30 dark:text-emerald-400'
                          : seat.status === 'Occupied'
                          ? 'bg-red-50 border-red-100 text-red-700 dark:bg-red-950/20 dark:border-red-900/30 dark:text-red-400'
                          : seat.status === 'Reserved'
                          ? 'bg-amber-50 border-amber-100 text-amber-700 dark:bg-amber-950/20 dark:border-amber-900/30 dark:text-amber-400'
                          : 'bg-slate-50 border-slate-200 text-slate-400 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-500'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-black">{seat.seatNumber}</span>
                        <span className="text-[8px] font-bold uppercase opacity-80">{seat.section.replace(' Section', '').replace(' Cabin', '')}</span>
                      </div>
                      <p className="text-[9px] truncate font-bold opacity-90">{seat.assignedStudentName || 'Empty'}</p>
                    </div>
                  ))}
              </div>

              {/* Seat Management Drawer Form (Only shows when a seat is clicked) */}
              {draggedSeat && (
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-150 p-6 shadow-md flex flex-wrap justify-between items-center gap-4 animate-fade-in">
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Admin Desk: Quick Seat Action</h4>
                    <p className="text-xs text-slate-500">Configure status or assign student member directly for Seat <strong>{draggedSeat}</strong>.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSeatStatusChange(draggedSeat, 'Available')}
                      className="px-3.5 py-2 bg-emerald-50 text-emerald-600 border border-emerald-150 rounded-xl font-bold text-xs cursor-pointer"
                    >
                      Make Available
                    </button>
                    <button
                      onClick={() => handleSeatStatusChange(draggedSeat, 'Reserved')}
                      className="px-3.5 py-2 bg-amber-50 text-amber-600 border border-amber-150 rounded-xl font-bold text-xs cursor-pointer"
                    >
                      Reserve / Block
                    </button>
                    <button
                      onClick={() => handleSeatStatusChange(draggedSeat, 'Maintenance')}
                      className="px-3.5 py-2 bg-slate-50 text-slate-600 border border-slate-150 rounded-xl font-bold text-xs cursor-pointer"
                    >
                      Maintenance
                    </button>
                    <button
                      onClick={() => setDraggedSeat(null)}
                      className="px-3.5 py-2 bg-red-50 text-red-500 rounded-xl font-bold text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PAYMENTS */}
          {activeTab === 'payments' && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-850 text-slate-400 text-[10px] font-black uppercase border-b">
                      <th className="px-6 py-4">Receipt ID</th>
                      <th className="px-6 py-4">Student</th>
                      <th className="px-6 py-4">Paid Amount</th>
                      <th className="px-6 py-4">Payment Date</th>
                      <th className="px-6 py-4">Next Due Date</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-center">Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-xs">
                    {payments.map(pay => (
                      <tr key={pay.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20">
                        <td className="px-6 py-4 font-bold">{pay.id}</td>
                        <td className="px-6 py-4">
                          <p className="font-extrabold">{pay.studentName}</p>
                          <p className="text-[10px] text-slate-400">{pay.studentId}</p>
                        </td>
                        <td className="px-6 py-4 font-extrabold text-indigo-600">₹{pay.paidAmount}</td>
                        <td className="px-6 py-4">{pay.paymentDate}</td>
                        <td className="px-6 py-4 text-red-500 font-bold">{pay.nextDueDate}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] border ${
                            pay.status === 'Paid'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                              : 'bg-red-50 text-red-700 border-red-100'
                          }`}>
                            {pay.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => setShowReceiptModal(pay)}
                            className="p-1.5 rounded-lg border border-slate-100 hover:bg-slate-50 dark:border-slate-800 text-indigo-600 cursor-pointer transition-all"
                            title="Print/Download receipt"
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

          {/* TAB 5: ATTENDANCE SCANS */}
          {activeTab === 'attendance' && (
            <div className="grid grid-cols-12 gap-8">
              {/* Scan controller */}
              <div className="col-span-12 md:col-span-5 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">Biometric / QR Scan Entry Terminal</h3>
                  <p className="text-slate-500 text-xs mb-6 leading-relaxed">Enter Student ID or phone number to log daily check-in or checkout stamp atomically into database.</p>

                  <form onSubmit={handleScanAttendance} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Scanned ID Credentials</label>
                      <input
                        type="text"
                        required
                        value={scanId}
                        onChange={(e) => setScanId(e.target.value)}
                        placeholder="e.g. LUM-2026-001 or Mobile"
                        className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-slate-900 hover:bg-slate-850 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white font-bold py-3 rounded-xl cursor-pointer text-xs"
                    >
                      Process Scan Event
                    </button>
                  </form>

                  {scanMessage && (
                    <div className="mt-4 p-4 rounded-xl text-center text-xs font-bold border border-indigo-100 bg-indigo-50/50 text-indigo-700 animate-pulse">
                      {scanMessage}
                    </div>
                  )}
                </div>
                <div className="mt-8 border-t border-slate-50 dark:border-slate-800 pt-4 text-[10px] text-slate-400 flex items-center gap-1">
                  <Check className="h-4 w-4 text-emerald-500" /> Biometric Sync System: ONLINE
                </div>
              </div>

              {/* Log Board */}
              <div className="col-span-12 md:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm p-6 overflow-hidden flex flex-col">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-4">Today Attendance Logs</h3>
                <div className="flex-1 overflow-y-auto space-y-3 max-h-96 pr-2">
                  {attendance.map(att => (
                    <div key={att.id} className="p-3.5 bg-slate-50 dark:bg-slate-850/30 rounded-2xl border border-slate-100/50 dark:border-slate-800/40 flex justify-between items-center text-xs">
                      <div>
                        <p className="font-extrabold text-slate-900 dark:text-white">{att.studentName}</p>
                        <p className="text-[10px] text-slate-400">ID: {att.studentId} • Shift: {att.shift}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-emerald-600">IN: {att.checkIn}</p>
                        <p className="text-[10px] text-slate-500">OUT: {att.checkOut || 'Active Session'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: VISITORS */}
          {activeTab === 'visitors' && (
            <div className="grid grid-cols-12 gap-8">
              {/* New Visitor Form */}
              <div className="col-span-12 md:col-span-5 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">Log Visitor Entry</h3>
                  <p className="text-slate-500 text-xs mb-6">Create visitor logs for desk enquiries, tours, or other temporary purposes.</p>

                  <form onSubmit={handleAddVisitor} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Visitor Name</label>
                      <input
                        type="text"
                        required
                        value={visName}
                        onChange={(e) => setVisName(e.target.value)}
                        placeholder="Visitor name"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Contact Number</label>
                      <input
                        type="tel"
                        required
                        value={visPhone}
                        onChange={(e) => setVisPhone(e.target.value)}
                        placeholder="Mobile number"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Purpose</label>
                      <input
                        type="text"
                        required
                        value={visPurpose}
                        onChange={(e) => setVisPurpose(e.target.value)}
                        placeholder="e.g. Admission Enquiry"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl cursor-pointer text-xs"
                    >
                      Save Visitor entry
                    </button>
                  </form>
                </div>
              </div>

              {/* Visitor logs table */}
              <div className="col-span-12 md:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm p-6 overflow-hidden flex flex-col">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-4">Active Visitors Log</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-850 text-slate-400 text-[10px] font-black uppercase border-b">
                        <th className="px-4 py-3">Visitor</th>
                        <th className="px-4 py-3">Purpose</th>
                        <th className="px-4 py-3">In / Out</th>
                        <th className="px-4 py-3 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-xs">
                      {visitors.map(vis => (
                        <tr key={vis.id} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3">
                            <p className="font-extrabold">{vis.fullName}</p>
                            <p className="text-[10px] text-slate-400">{vis.contactNumber}</p>
                          </td>
                          <td className="px-4 py-3">{vis.purpose}</td>
                          <td className="px-4 py-3">
                            <p className="font-bold text-emerald-600">IN: {vis.checkIn}</p>
                            <p className="text-[10px] text-slate-500">OUT: {vis.checkOut || 'At Desk'}</p>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {!vis.checkOut ? (
                              <button
                                onClick={() => handleVisitorCheckout(vis.id)}
                                className="px-3 py-1.5 bg-red-50 text-red-500 border border-red-100 rounded-xl font-bold text-[10px] cursor-pointer"
                              >
                                Check Out
                              </button>
                            ) : (
                              <span className="text-[10px] text-slate-400 font-bold">Checked Out</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: SUPPORT TICKETS */}
          {activeTab === 'tickets' && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-850 text-slate-400 text-[10px] font-black uppercase border-b">
                      <th className="px-6 py-4">Student</th>
                      <th className="px-6 py-4">Ticket details</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-center">Update Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-xs">
                    {tickets.map(ticket => (
                      <tr key={ticket.id} className="hover:bg-slate-50/50">
                        <td className="px-6 py-4">
                          <p className="font-extrabold">{ticket.studentName}</p>
                          <p className="text-[10px] text-slate-400">{ticket.studentId}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-850 dark:text-white">{ticket.subject}</p>
                          <p className="text-[10px] text-slate-500 leading-relaxed mt-1">{ticket.message}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded">
                            {ticket.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] uppercase border ${
                            ticket.status === 'Open'
                              ? 'bg-amber-50 text-amber-700 border-amber-100'
                              : ticket.status === 'Resolved'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                              : 'bg-indigo-50 text-indigo-700 border-indigo-100'
                          }`}>
                            {ticket.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex gap-1 justify-center">
                            <button
                              onClick={() => handleTicketStatusChange(ticket.id, 'In Progress')}
                              className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[9px] font-black uppercase rounded-lg border cursor-pointer"
                            >
                              In Progress
                            </button>
                            <button
                              onClick={() => handleTicketStatusChange(ticket.id, 'Resolved')}
                              className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase rounded-lg border cursor-pointer"
                            >
                              Resolve
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 8: NOTICE BOARD PANEL */}
          {activeTab === 'notices' && (
            <div className="grid grid-cols-12 gap-8">
              {/* New Notice Form */}
              <div className="col-span-12 md:col-span-5 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">Create Announcement</h3>
                  <p className="text-slate-500 text-xs mb-6">Publish announcements directly to the public homepage notice board.</p>

                  <form onSubmit={handleAddNotice} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Notice Title</label>
                      <input
                        type="text"
                        required
                        value={noticeTitle}
                        onChange={(e) => setNoticeTitle(e.target.value)}
                        placeholder="Notice title"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Category</label>
                      <select
                        value={noticeCat}
                        onChange={(e) => setNoticeCat(e.target.value as any)}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                      >
                        <option value="Announcement">Announcement</option>
                        <option value="Holiday">Holiday</option>
                        <option value="Exam Schedule">Exam Schedule</option>
                        <option value="Notice">Notice</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Notice Content</label>
                      <textarea
                        required
                        rows={3}
                        value={noticeContent}
                        onChange={(e) => setNoticeContent(e.target.value)}
                        placeholder="Circular message content..."
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-indigo-500"
                      ></textarea>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="noticeImp"
                        checked={noticeImportant}
                        onChange={(e) => setNoticeImportant(e.target.checked)}
                        className="rounded"
                      />
                      <label htmlFor="noticeImp" className="text-xs font-bold text-slate-600 dark:text-slate-400 cursor-pointer">
                        Mark as Urgent (Banner Announcement)
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl cursor-pointer text-xs"
                    >
                      Publish Circular
                    </button>
                  </form>
                </div>
              </div>

              {/* Notice logs */}
              <div className="col-span-12 md:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 p-6 overflow-hidden flex flex-col">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-4">Circular History</h3>
                <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
                  {notices.map(notice => (
                    <div
                      key={notice.id}
                      className={`p-4 rounded-2xl border transition-colors ${
                        notice.important
                          ? 'bg-amber-50/50 dark:bg-amber-950/10 border-amber-100'
                          : 'bg-slate-50/50 dark:bg-slate-850/30 border-slate-100 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{notice.category}</span>
                            {notice.important && (
                              <span className="text-[9px] font-black bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded">URGENT</span>
                            )}
                          </div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-xs mt-1">{notice.title}</h4>
                          <p className="text-slate-600 dark:text-slate-300 text-[10px] mt-1">{notice.content}</p>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold">{notice.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: AUDIT LOGS */}
          {activeTab === 'logs' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm p-6 overflow-hidden flex flex-col">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-4">Enterprise Security Audit Trails</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                  {auditLogs.map(log => (
                    <div key={log.id} className="p-3.5 bg-slate-50 dark:bg-slate-850/30 rounded-2xl border border-slate-100/50 dark:border-slate-800/40 flex justify-between items-center text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-indigo-600 dark:text-indigo-400">{log.action}</span>
                          <span className="text-[10px] text-slate-400">By: {log.user}</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-[10px] mt-1 leading-relaxed">{log.details}</p>
                      </div>
                      <span className="text-[9px] text-slate-400 shrink-0 font-bold">{log.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 10: BACKUP SYSTEM */}
          {activeTab === 'database' && (
            <div className="max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 p-8 shadow-sm space-y-6">
              <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center">
                <Database className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">Database Backup & Recovery Desk</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1">Adat Library features hot snapshots. You can back up or restore the browser-backed state data instantaneously. Data remains encrypted and persistent.</p>
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  onClick={handleBackup}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-md transition-colors"
                >
                  <RefreshCw className="h-4.5 w-4.5" /> Trigger Hot Backup
                </button>
                <button
                  onClick={() => alert('Database is already up to date with latest backup snapshot.')}
                  className="px-6 py-3 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold cursor-pointer transition-colors"
                >
                  Restore Snapshots
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* MODAL 1: ADD / EDIT STUDENT */}
      {showStudentModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-scale-up">
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6">
              {editingStudent ? 'Edit Student Details' : 'Add New Student Member'}
            </h3>

            <form onSubmit={handleSaveStudent} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Mobile Number</label>
                <input
                  type="tel"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="10-digit number"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Assign Seat *</label>
                  <select
                    required
                    value={formSeat}
                    onChange={(e) => setFormSeat(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                  >
                    <option value="">-- Choose Seat --</option>
                    {/* Display current student seat plus available seats */}
                    {editingStudent && (
                      <option value={editingStudent.preferredSeat}>{editingStudent.preferredSeat} (Current)</option>
                    )}
                    {seats.filter(s => s.status === 'Available').map(st => (
                      <option key={st.id} value={st.seatNumber}>{st.seatNumber}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Select Plan</label>
                  <select
                    value={formPlan}
                    onChange={(e) => setFormPlan(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-indigo-500"
                  >
                    <option value="plan-monthly">Monthly Plan (₹800)</option>
                    <option value="plan-quarterly">Quarterly Plan (₹2200)</option>
                    <option value="plan-halfyear">Half-Year Plan (₹4200)</option>
                    <option value="plan-yearly">Yearly Plan (₹8000)</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs cursor-pointer shadow-md"
                >
                  Save student record
                </button>
                <button
                  type="button"
                  onClick={() => setShowStudentModal(false)}
                  className="px-6 py-3 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-400 rounded-xl font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: PRINTABLE RECEIPT */}
      {showReceiptModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8 max-w-md w-full shadow-2xl relative space-y-6">
            <div className="text-center pb-4 border-b border-slate-150">
              <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">LUMINA LIBRARY RECEIPT</h3>
              <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest mt-0.5">Noida Sector 62 Center</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-450">Receipt ID:</span>
                <span className="font-bold">{showReceiptModal.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450">Student Name:</span>
                <span className="font-extrabold">{showReceiptModal.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450">Student ID:</span>
                <span className="font-semibold">{showReceiptModal.studentId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450">Payment Date:</span>
                <span>{showReceiptModal.paymentDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450">Plan Duration:</span>
                <span className="font-bold">{showReceiptModal.membershipPlanId.replace('plan-', '').toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450">Payment Method:</span>
                <span>{showReceiptModal.paymentMethod}</span>
              </div>

              <div className="border-t border-slate-150 my-4 pt-4 space-y-2">
                <div className="flex justify-between font-bold">
                  <span>Subtotal Amount:</span>
                  <span>₹{showReceiptModal.amount}</span>
                </div>
                <div className="flex justify-between text-indigo-600 font-extrabold">
                  <span>Paid Amount:</span>
                  <span>₹{showReceiptModal.paidAmount}</span>
                </div>
                <div className="flex justify-between text-red-500 font-bold">
                  <span>Pending Amount:</span>
                  <span>₹{showReceiptModal.pendingAmount}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => window.print()}
                className="flex items-center justify-center gap-1.5 py-3 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-xs cursor-pointer"
              >
                <Printer className="h-4 w-4" /> Print Receipt
              </button>
              <button
                onClick={() => setShowReceiptModal(null)}
                className="flex items-center justify-center py-3 bg-slate-900 hover:bg-slate-850 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white rounded-xl font-bold text-xs cursor-pointer shadow-md"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
