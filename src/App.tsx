/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeView from './views/HomeView';
import FacilitiesView from './views/FacilitiesView';
import GalleryView from './views/GalleryView';
import MembershipPlansView from './views/MembershipPlansView';
import RegisterView from './views/RegisterView';
import LoginView from './views/LoginView';
import AdminDashboardView from './views/AdminDashboardView';
import StudentProfileView from './views/StudentProfileView';
import { dbStore, Student, Payment, Seat, Attendance, Visitor, Notice, AuditLog, Staff, SupportTicket, Review } from './services/db';

export default function App() {
  // Global View Routing State
  const [currentView, setCurrentView] = useState<string>('home');

  // Theme configuration
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Logged in User Session State
  const [currentUser, setCurrentUser] = useState<{
    type: 'admin' | 'student' | null;
    data: Student | null;
  }>({ type: null, data: null });

  // Database State Entities
  const [students, setStudents] = useState<Student[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  // Initialize DB and load into react state
  useEffect(() => {
    setStudents(dbStore.getStudents());
    setPayments(dbStore.getPayments());
    setSeats(dbStore.getSeats());
    setAttendance(dbStore.getAttendance());
    setVisitors(dbStore.getVisitors());
    setNotices(dbStore.getNotices());
    setAuditLogs(dbStore.getAuditLogs());
    setStaff(dbStore.getStaff());
    setTickets(dbStore.getTickets());
    setReviews(dbStore.getReviews());

    // Sync HTML theme class
    const savedTheme = localStorage.getItem('lum_theme');
    if (savedTheme === 'dark') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Theme Switch helper
  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('lum_theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // State update callbacks synced directly with LocalStorage
  const handleUpdateStudents = (updatedStudents: Student[]) => {
    setStudents(updatedStudents);
    dbStore.saveStudents(updatedStudents);
  };

  const handleUpdatePayments = (updatedPayments: Payment[]) => {
    setPayments(updatedPayments);
    dbStore.savePayments(updatedPayments);
  };

  const handleUpdateSeats = (updatedSeats: Seat[]) => {
    setSeats(updatedSeats);
    dbStore.saveSeats(updatedSeats);
  };

  const handleUpdateAttendance = (updatedAttendance: Attendance[]) => {
    setAttendance(updatedAttendance);
    dbStore.saveAttendance(updatedAttendance);
  };

  const handleUpdateVisitors = (updatedVisitors: Visitor[]) => {
    setVisitors(updatedVisitors);
    dbStore.saveVisitors(updatedVisitors);
  };

  const handleUpdateNotices = (updatedNotices: Notice[]) => {
    setNotices(updatedNotices);
    dbStore.saveNotices(updatedNotices);
  };

  const handleUpdateAuditLogs = (updatedLogs: AuditLog[]) => {
    setAuditLogs(updatedLogs);
    dbStore.saveAuditLogs(updatedLogs);
  };

  const handleUpdateTickets = (updatedTickets: SupportTicket[]) => {
    setTickets(updatedTickets);
    dbStore.saveTickets(updatedTickets);
  };

  // Auth Operations
  const handleLoginSuccess = (type: 'admin' | 'student', data: Student | null) => {
    setCurrentUser({ type, data });
    if (type === 'admin') {
      setCurrentView('admin');
    } else if (type === 'student') {
      setCurrentView('profile');
    }
  };

  const handleLogout = () => {
    setCurrentUser({ type: null, data: null });
    setCurrentView('home');
  };

  const handleRegisterStudent = (studentData: Omit<Student, 'id' | 'registrationDate' | 'expiryDate' | 'membershipStatus'>) => {
    // Construct new student model
    const newId = `LUM-2026-${String(students.length + 1).padStart(3, '0')}`;
    const todayStr = new Date().toISOString().split('T')[0];

    // Expiry calculated as 30 days default
    const expDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const newStudent: Student = {
      ...studentData,
      id: newId,
      registrationDate: todayStr,
      expiryDate: expDate,
      membershipStatus: 'Active',
    };

    // Save to Database state
    const nextStudentsList = [...students, newStudent];
    handleUpdateStudents(nextStudentsList);

    // Update seat status as Occupied
    const nextSeatsList = seats.map((s) => {
      if (s.seatNumber === studentData.preferredSeat) {
        return {
          ...s,
          status: 'Occupied' as const,
          assignedStudentId: newId,
          assignedStudentName: studentData.fullName,
        };
      }
      return s;
    });
    handleUpdateSeats(nextSeatsList);

    // Auto-generate initial paid receipt
    const price = studentData.membershipPlanId === 'plan-monthly' ? 800
      : studentData.membershipPlanId === 'plan-quarterly' ? 2200
      : studentData.membershipPlanId === 'plan-halfyear' ? 4200
      : 8000;

    const newPayment: Payment = {
      id: `PAY-${Date.now()}`,
      studentId: newId,
      studentName: studentData.fullName,
      membershipPlanId: studentData.membershipPlanId,
      amount: price,
      paidAmount: price,
      pendingAmount: 0,
      discount: 0,
      fine: 0,
      paymentDate: todayStr,
      nextDueDate: expDate,
      paymentMethod: studentData.paymentMethod,
      status: 'Paid',
    };
    handleUpdatePayments([...payments, newPayment]);

    // Push security Audit log
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      user: `${studentData.fullName} (${newId})`,
      action: 'Student Registration',
      details: `Self-registered for Seat ${studentData.preferredSeat} on plan ${studentData.membershipPlanId.replace('plan-', '').toUpperCase()}`,
      timestamp: new Date().toLocaleString(),
    };
    handleUpdateAuditLogs([newLog, ...auditLogs]);

    // Log-in automatically
    setCurrentUser({ type: 'student', data: newStudent });

    return newStudent;
  };

  const handleAddReview = (review: { fullName: string; rating: number; comment: string; role: string }) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      fullName: review.fullName,
      role: review.role,
      rating: review.rating,
      comment: review.comment,
      isApproved: true,
      date: new Date().toISOString().split('T')[0]
    };
    const nextReviews = [newReview, ...reviews];
    setReviews(nextReviews);
    dbStore.saveReviews(nextReviews);
  };

  const handleAddTicket = (ticket: { category: string; subject: string; message: string }) => {
    const student = currentUser.data;
    if (!student) return;

    const newTicket: SupportTicket = {
      id: `tick-${Date.now()}`,
      studentId: student.id,
      studentName: student.fullName,
      category: ticket.category as any,
      subject: ticket.subject,
      message: ticket.message,
      status: 'Open',
      date: new Date().toISOString().split('T')[0]
    };

    handleUpdateTickets([newTicket, ...tickets]);
  };

  const handleAddComplaintFromHome = (complaint: { fullName: string; category: string; subject: string; message: string }) => {
    const newTicket: SupportTicket = {
      id: `tick-${Date.now()}`,
      studentId: 'GUEST',
      studentName: complaint.fullName,
      category: complaint.category as any,
      subject: complaint.subject,
      message: complaint.message,
      status: 'Open',
      date: new Date().toISOString().split('T')[0]
    };
    handleUpdateTickets([newTicket, ...tickets]);
  };

  // Live Available seat count calculation
  const liveAvailableSeats = seats.filter((s) => s.status === 'Available').length;

  return (
    <div className={`min-h-screen flex flex-col ${theme === 'dark' ? 'dark bg-slate-950' : 'bg-slate-50'}`}>
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        currentUser={currentUser}
        onLogout={handleLogout}
        availableSeats={liveAvailableSeats}
      />

      <div className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={setCurrentView}
            onAddReview={handleAddReview}
            reviews={reviews}
            notices={notices}
            onAddComplaint={handleAddComplaintFromHome}
            seats={seats}
          />
        )}
        {currentView === 'facilities' && <FacilitiesView />}
        {currentView === 'gallery' && <GalleryView />}
        {currentView === 'membership' && <MembershipPlansView onNavigate={setCurrentView} />}
        {currentView === 'register' && (
          <RegisterView
            seats={seats}
            onRegister={handleRegisterStudent}
            onNavigate={setCurrentView}
          />
        )}
        {currentView === 'login' && (
          <LoginView
            onLoginSuccess={handleLoginSuccess}
            onNavigate={setCurrentView}
            students={students}
          />
        )}
        {currentView === 'admin' && (
          <AdminDashboardView
            students={students}
            payments={payments}
            seats={seats}
            attendance={attendance}
            visitors={visitors}
            notices={notices}
            auditLogs={auditLogs}
            staff={staff}
            tickets={tickets}
            onUpdateStudents={handleUpdateStudents}
            onUpdatePayments={handleUpdatePayments}
            onUpdateSeats={handleUpdateSeats}
            onUpdateAttendance={handleUpdateAttendance}
            onUpdateVisitors={handleUpdateVisitors}
            onUpdateNotices={handleUpdateNotices}
            onUpdateAuditLogs={handleUpdateAuditLogs}
            onUpdateTickets={handleUpdateTickets}
          />
        )}
        {currentView === 'profile' && currentUser.data && (
          <StudentProfileView
            student={currentUser.data}
            payments={payments.filter((p) => p.studentId === currentUser.data?.id)}
            attendance={attendance.filter((a) => a.studentId === currentUser.data?.id)}
            tickets={tickets.filter((t) => t.studentId === currentUser.data?.id)}
            onAddTicket={handleAddTicket}
          />
        )}
      </div>
    </div>
  );
}
