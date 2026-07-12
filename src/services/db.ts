/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Database Interfaces
export interface Student {
  id: string; // Auto-generated Membership ID like "LUM-2026-001"
  photo: string;
  fullName: string;
  fatherName: string;
  mobileNumber: string;
  whatsAppNumber: string;
  email: string;
  address: string;
  college: string;
  occupation: 'Student' | 'Job Aspirant' | 'Working Professional' | 'Other';
  idProofType: 'Aadhar' | 'PAN' | 'Driving License' | 'College ID';
  idProofNumber: string;
  emergencyContact: string;
  membershipPlanId: string;
  preferredSeat: string; // e.g. "G-12", "F-04"
  preferredShift: 'Morning (6 AM - 12 PM)' | 'Afternoon (12 PM - 6 PM)' | 'Evening (6 PM - 12 AM)' | 'Night (12 AM - 6 AM)' | 'Full Day';
  paymentMethod: 'UPI' | 'Card' | 'Cash' | 'NetBanking';
  registrationDate: string;
  joiningDate: string;
  expiryDate: string;
  membershipStatus: 'Active' | 'Inactive' | 'Expired' | 'Suspended';
  passwordHash: string; // stored simply for mockup
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  membershipPlanId: string;
  amount: number;
  paidAmount: number;
  pendingAmount: number;
  discount: number;
  fine: number;
  paymentDate: string;
  nextDueDate: string;
  paymentMethod: 'UPI' | 'Card' | 'Cash' | 'NetBanking';
  status: 'Paid' | 'Partially Paid' | 'Pending' | 'Overdue';
}

export interface Seat {
  id: string; // e.g. "G-01", "F-12"
  seatNumber: string;
  floor: 'Ground Floor' | 'First Floor' | 'Second Floor';
  section: 'Cabin Section' | 'Girls Section' | 'Boys Section' | 'Premium Cabin';
  status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance';
  assignedStudentId: string | null;
  assignedStudentName: string | null;
}

export interface Attendance {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  checkIn: string;
  checkOut: string | null;
  status: 'Present' | 'Late' | 'Absent';
  shift: string;
}

export interface Review {
  id: string;
  fullName: string;
  rating: number;
  comment: string;
  photo: string;
  role: string;
  isApproved: boolean;
  date: string;
}

export interface Visitor {
  id: string;
  fullName: string;
  contactNumber: string;
  purpose: string;
  checkIn: string;
  checkOut: string | null;
  date: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Announcement' | 'Holiday' | 'Exam Schedule' | 'Notice';
  important: boolean;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  isAvailable: boolean;
  type: 'Physical' | 'E-Book';
  pdfUrl?: string;
  coverImage?: string;
  recommendationScore?: number;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  role: 'Manager' | 'Librarian' | 'Security' | 'IT Admin';
  status: 'Active' | 'Inactive';
}

export interface SupportTicket {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  message: string;
  category: 'Complaint' | 'Suggestion' | 'Technical Issue' | 'Seat Transfer';
  status: 'Open' | 'In Progress' | 'Resolved';
  date: string;
}

// Initial Seed Data
const defaultPlans = [
  { id: 'plan-monthly', name: 'Monthly Plan', duration: 1, price: 800, benefits: ['High-speed Wi-Fi', 'Comfortable Cabin Seat', 'Clean Washroom', 'AC Reading Hall'] },
  { id: 'plan-quarterly', name: 'Quarterly Plan', duration: 3, price: 2200, benefits: ['High-speed Wi-Fi', 'Comfortable Cabin Seat', 'Clean Washroom', 'AC Reading Hall', 'Personal Locker Included', '1 Mock Test/mo'] },
  { id: 'plan-halfyear', name: 'Half-Year Plan', duration: 6, price: 4200, benefits: ['High-speed Wi-Fi', 'Comfortable Cabin Seat', 'Clean Washroom', 'AC Reading Hall', 'Personal Locker Included', 'Tea & Coffee (1/day)', 'Premium Cabin Access'] },
  { id: 'plan-yearly', name: 'Yearly Plan', duration: 12, price: 8000, benefits: ['High-speed Wi-Fi', 'Comfortable Cabin Seat', 'Clean Washroom', 'AC Reading Hall', 'Personal Locker Included', 'Unlimited Tea & Coffee', 'Premium Cabin Access', 'Free Printing (50 pages/mo)'] },
];

const seedReviews: Review[] = [
  { id: 'rev-1', fullName: 'Arjun Sharma', rating: 5, comment: 'Adat Library has the best silent cabins. High-speed WiFi is amazing for online lectures!', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', role: 'UPSC Aspirant', isApproved: true, date: '2026-07-10' },
  { id: 'rev-2', fullName: 'Sneha Patel', rating: 5, comment: 'Very comfortable chairs and premium environment. The separate girls section feels extremely secure and peaceful.', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', role: 'Chartered Accountant Student', isApproved: true, date: '2026-07-08' },
  { id: 'rev-3', fullName: 'Vikram Singh', rating: 4, comment: 'Clean washrooms, continuous power backup, and cooperative staff. Strongly recommended!', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', role: 'Software Engineer', isApproved: true, date: '2026-07-05' },
];

const seedNotices: Notice[] = [
  { id: 'n-1', title: 'Independence Day Library Timings', content: 'On 15th August, the library will be open from 6:00 AM to 1:00 PM only. Full standard operations will resume from 16th August.', date: '2026-07-11', category: 'Holiday', important: true },
  { id: 'n-2', title: 'Weekly UPSC Mock Test Schedule', content: 'Our weekly exam prep practice sheet session is scheduled for Sunday at 10:00 AM in the Discussion Hall.', date: '2026-07-10', category: 'Exam Schedule', important: false },
  { id: 'n-3', title: 'New Premium Cabins Added on 2nd Floor', content: 'We have added 15 new extra-wide comfortable cabins with dedicated charging ports on the second floor. Book/Transfer now!', date: '2026-07-09', category: 'Announcement', important: true },
];

const seedBooks: Book[] = [
  { id: 'b-1', title: 'Indian Polity (6th Edition)', author: 'M. Laxmikanth', category: 'Civil Services', isAvailable: true, type: 'Physical', recommendationScore: 95 },
  { id: 'b-2', title: 'A Brief History of Modern India', author: 'Rajiv Ahir (Spectrum)', category: 'History', isAvailable: true, type: 'Physical', recommendationScore: 92 },
  { id: 'b-3', title: 'Quantitative Aptitude for Competitive Examinations', author: 'R.S. Aggarwal', category: 'Mathematics', isAvailable: false, type: 'Physical', recommendationScore: 88 },
  { id: 'b-4', title: 'General Studies Paper-I E-Notes', author: 'Adat Library Digital Faculty', category: 'Study Material', isAvailable: true, type: 'E-Book', pdfUrl: '#', coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=150', recommendationScore: 97 },
  { id: 'b-5', title: 'Vocabulary & Verbal Ability Builder', author: 'Norman Lewis', category: 'English', isAvailable: true, type: 'E-Book', pdfUrl: '#', coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=150', recommendationScore: 89 },
];

const seedStaff: Staff[] = [
  { id: 'st-1', name: 'Ramesh Chandra', email: 'ramesh@library.com', role: 'Manager', status: 'Active' },
  { id: 'st-2', name: 'Sunita Roy', email: 'sunita@library.com', role: 'Librarian', status: 'Active' },
  { id: 'st-3', name: 'Harish Kumar', email: 'harish@library.com', role: 'Security', status: 'Active' },
];

// Seed Students, Payments, Seats, and Attendance
const seedStudents = (): Student[] => {
  const list: Student[] = [
    {
      id: 'LUM-2026-001',
      photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
      fullName: 'Rahul Verma',
      fatherName: 'Sanjay Verma',
      mobileNumber: '9876543210',
      whatsAppNumber: '9876543210',
      email: 'rahul@gmail.com',
      address: 'Sector 15, Noida, UP',
      college: 'Delhi University',
      occupation: 'Student',
      idProofType: 'Aadhar',
      idProofNumber: '123456789012',
      emergencyContact: 'Sanjay Verma - 9876543211',
      membershipPlanId: 'plan-monthly',
      preferredSeat: 'G-01',
      preferredShift: 'Morning (6 AM - 12 PM)',
      paymentMethod: 'UPI',
      registrationDate: '2026-06-12',
      joiningDate: '2026-06-12',
      expiryDate: '2026-07-12',
      membershipStatus: 'Active',
      passwordHash: 'student123',
    },
    {
      id: 'LUM-2026-002',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      fullName: 'Priya Sharma',
      fatherName: 'Kishore Sharma',
      mobileNumber: '8765432109',
      whatsAppNumber: '8765432109',
      email: 'priya@gmail.com',
      address: 'Raja Garden, New Delhi',
      college: 'IGNOU',
      occupation: 'Job Aspirant',
      idProofType: 'PAN',
      idProofNumber: 'ABCDE1234F',
      emergencyContact: 'Kishore Sharma - 8765432108',
      membershipPlanId: 'plan-quarterly',
      preferredSeat: 'G-12',
      preferredShift: 'Afternoon (12 PM - 6 PM)',
      paymentMethod: 'Card',
      registrationDate: '2026-05-15',
      joiningDate: '2026-05-15',
      expiryDate: '2026-08-15',
      membershipStatus: 'Active',
      passwordHash: 'student123',
    },
    {
      id: 'LUM-2026-003',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      fullName: 'Aditya Sen',
      fatherName: 'Pradip Sen',
      mobileNumber: '7654321098',
      whatsAppNumber: '7654321098',
      email: 'aditya@gmail.com',
      address: 'Salt Lake, Kolkata',
      college: 'IIT Kharagpur',
      occupation: 'Working Professional',
      idProofType: 'Driving License',
      idProofNumber: 'DL-123456',
      emergencyContact: 'Pradip Sen - 7654321097',
      membershipPlanId: 'plan-halfyear',
      preferredSeat: 'F-05',
      preferredShift: 'Full Day',
      paymentMethod: 'UPI',
      registrationDate: '2026-02-10',
      joiningDate: '2026-02-10',
      expiryDate: '2026-08-10',
      membershipStatus: 'Active',
      passwordHash: 'student123',
    },
    {
      id: 'LUM-2026-004',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      fullName: 'Neha Kapoor',
      fatherName: 'Manish Kapoor',
      mobileNumber: '9123456789',
      whatsAppNumber: '9123456789',
      email: 'neha@gmail.com',
      address: 'Bandra, Mumbai',
      college: 'HR College',
      occupation: 'Student',
      idProofType: 'Aadhar',
      idProofNumber: '987654321098',
      emergencyContact: 'Manish Kapoor - 9123456780',
      membershipPlanId: 'plan-monthly',
      preferredSeat: 'G-15',
      preferredShift: 'Evening (6 PM - 12 AM)',
      paymentMethod: 'Cash',
      registrationDate: '2026-06-01',
      joiningDate: '2026-06-01',
      expiryDate: '2026-07-01',
      membershipStatus: 'Expired',
      passwordHash: 'student123',
    },
    {
      id: 'LUM-2026-005',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      fullName: 'Vikash Yadav',
      fatherName: 'Balram Yadav',
      mobileNumber: '9876123456',
      whatsAppNumber: '9876123456',
      email: 'vikash@gmail.com',
      address: 'HSR Layout, Bangalore',
      college: 'PES University',
      occupation: 'Job Aspirant',
      idProofType: 'Aadhar',
      idProofNumber: '112233445566',
      emergencyContact: 'Balram Yadav - 9876123450',
      membershipPlanId: 'plan-yearly',
      preferredSeat: 'S-02',
      preferredShift: 'Full Day',
      paymentMethod: 'UPI',
      registrationDate: '2026-01-01',
      joiningDate: '2026-01-01',
      expiryDate: '2026-12-31',
      membershipStatus: 'Active',
      passwordHash: 'student123',
    }
  ];
  return list;
};

const seedPayments = (): Payment[] => [
  { id: 'PAY-101', studentId: 'LUM-2026-001', studentName: 'Rahul Verma', membershipPlanId: 'plan-monthly', amount: 800, paidAmount: 800, pendingAmount: 0, discount: 0, fine: 0, paymentDate: '2026-06-12', nextDueDate: '2026-07-12', paymentMethod: 'UPI', status: 'Paid' },
  { id: 'PAY-102', studentId: 'LUM-2026-002', studentName: 'Priya Sharma', membershipPlanId: 'plan-quarterly', amount: 2200, paidAmount: 2200, pendingAmount: 0, discount: 0, fine: 0, paymentDate: '2026-05-15', nextDueDate: '2026-08-15', paymentMethod: 'Card', status: 'Paid' },
  { id: 'PAY-103', studentId: 'LUM-2026-003', studentName: 'Aditya Sen', membershipPlanId: 'plan-halfyear', amount: 4200, paidAmount: 3000, pendingAmount: 1200, discount: 0, fine: 0, paymentDate: '2026-02-10', nextDueDate: '2026-08-10', paymentMethod: 'UPI', status: 'Partially Paid' },
  { id: 'PAY-104', studentId: 'LUM-2026-004', studentName: 'Neha Kapoor', membershipPlanId: 'plan-monthly', amount: 800, paidAmount: 0, pendingAmount: 800, discount: 0, fine: 50, paymentDate: '2026-06-01', nextDueDate: '2026-07-01', paymentMethod: 'Cash', status: 'Overdue' },
  { id: 'PAY-105', studentId: 'LUM-2026-005', studentName: 'Vikash Yadav', membershipPlanId: 'plan-yearly', amount: 8000, paidAmount: 8000, pendingAmount: 0, discount: 500, fine: 0, paymentDate: '2026-01-01', nextDueDate: '2026-12-31', paymentMethod: 'UPI', status: 'Paid' }
];

const generateSeats = (): Seat[] => {
  const seats: Seat[] = [];
  const floors: ('Ground Floor' | 'First Floor' | 'Second Floor')[] = ['Ground Floor', 'First Floor', 'Second Floor'];
  const prefixes = ['G', 'F', 'S'];
  const sections: ('Cabin Section' | 'Girls Section' | 'Boys Section' | 'Premium Cabin')[] = ['Cabin Section', 'Girls Section', 'Boys Section', 'Premium Cabin'];

  floors.forEach((floor, fIdx) => {
    const pref = prefixes[fIdx];
    for (let i = 1; i <= 24; i++) {
      const seatNum = `${pref}-${i.toString().padStart(2, '0')}`;
      let status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance' = 'Available';
      let assignedStudentId: string | null = null;
      let assignedStudentName: string | null = null;

      // Assign some seed students
      if (seatNum === 'G-01') {
        status = 'Occupied';
        assignedStudentId = 'LUM-2026-001';
        assignedStudentName = 'Rahul Verma';
      } else if (seatNum === 'G-12') {
        status = 'Occupied';
        assignedStudentId = 'LUM-2026-002';
        assignedStudentName = 'Priya Sharma';
      } else if (seatNum === 'F-05') {
        status = 'Occupied';
        assignedStudentId = 'LUM-2026-003';
        assignedStudentName = 'Aditya Sen';
      } else if (seatNum === 'G-15') {
        status = 'Reserved'; // Reserved for expired member Neha Kapoor
        assignedStudentId = 'LUM-2026-004';
        assignedStudentName = 'Neha Kapoor';
      } else if (seatNum === 'S-02') {
        status = 'Occupied';
        assignedStudentId = 'LUM-2026-005';
        assignedStudentName = 'Vikash Yadav';
      } else if (i === 4 && fIdx === 0) {
        status = 'Maintenance';
      } else if (i === 8 && fIdx === 1) {
        status = 'Reserved';
      }

      // Map to section
      let section = sections[0];
      if (i > 18) section = sections[3]; // Premium Cabin
      else if (i > 12) section = sections[2]; // Boys Section
      else if (i > 6) section = sections[1]; // Girls Section

      seats.push({
        id: seatNum,
        seatNumber: seatNum,
        floor,
        section,
        status,
        assignedStudentId,
        assignedStudentName
      });
    }
  });

  return seats;
};

const seedAttendance = (): Attendance[] => [
  { id: 'att-1', studentId: 'LUM-2026-001', studentName: 'Rahul Verma', date: '2026-07-12', checkIn: '06:15 AM', checkOut: '11:45 AM', status: 'Present', shift: 'Morning' },
  { id: 'att-2', studentId: 'LUM-2026-002', studentName: 'Priya Sharma', date: '2026-07-12', checkIn: '12:05 PM', checkOut: null, status: 'Present', shift: 'Afternoon' },
  { id: 'att-3', studentId: 'LUM-2026-003', studentName: 'Aditya Sen', date: '2026-07-12', checkIn: '08:00 AM', checkOut: null, status: 'Present', shift: 'Full Day' },
  { id: 'att-4', studentId: 'LUM-2026-005', studentName: 'Vikash Yadav', date: '2026-07-12', checkIn: '08:45 AM', checkOut: null, status: 'Late', shift: 'Full Day' },
];

const seedVisitors = (): Visitor[] => [
  { id: 'vis-1', fullName: 'Amit Saxena', contactNumber: '9988776655', purpose: 'Enquiry for Half-Year membership', checkIn: '09:15 AM', checkOut: '09:45 AM', date: '2026-07-12' },
  { id: 'vis-2', fullName: 'Simran Sethi', contactNumber: '9898989898', purpose: 'Locker details enquiry', checkIn: '10:30 AM', checkOut: null, date: '2026-07-12' },
];

const seedAuditLogs = (): AuditLog[] => [
  { id: 'log-1', user: 'Admin (admin@library.com)', action: 'Seat Assigned', details: 'Assigned Seat G-01 to Rahul Verma', timestamp: '2026-07-12 08:30 AM' },
  { id: 'log-2', user: 'Admin (admin@library.com)', action: 'Membership Created', details: 'Created Quarterly Plan for Priya Sharma', timestamp: '2026-07-12 09:00 AM' },
  { id: 'log-3', user: 'Rahul Verma', action: 'Checked In', details: 'Student scanned QR code for entry', timestamp: '2026-07-12 06:15 AM' },
];

// LocalStorage Store Wrapper
class DbStore {
  private get<T>(key: string, defaultVal: T): T {
    try {
      const data = localStorage.getItem(`lum_lib_${key}`);
      return data ? JSON.parse(data) : defaultVal;
    } catch {
      return defaultVal;
    }
  }

  private set<T>(key: string, val: T) {
    try {
      localStorage.setItem(`lum_lib_${key}`, JSON.stringify(val));
    } catch (e) {
      console.error(e);
    }
  }

  public getStudents(): Student[] {
    return this.get<Student[]>('students', seedStudents());
  }
  public saveStudents(data: Student[]) {
    this.set('students', data);
  }

  public getPayments(): Payment[] {
    return this.get<Payment[]>('payments', seedPayments());
  }
  public savePayments(data: Payment[]) {
    this.set('payments', data);
  }

  public getSeats(): Seat[] {
    return this.get<Seat[]>('seats', generateSeats());
  }
  public saveSeats(data: Seat[]) {
    this.set('seats', data);
  }

  public getAttendance(): Attendance[] {
    return this.get<Attendance[]>('attendance', seedAttendance());
  }
  public saveAttendance(data: Attendance[]) {
    this.set('attendance', data);
  }

  public getReviews(): Review[] {
    return this.get<Review[]>('reviews', seedReviews);
  }
  public saveReviews(data: Review[]) {
    this.set('reviews', data);
  }

  public getNotices(): Notice[] {
    return this.get<Notice[]>('notices', seedNotices);
  }
  public saveNotices(data: Notice[]) {
    this.set('notices', data);
  }

  public getBooks(): Book[] {
    return this.get<Book[]>('books', seedBooks);
  }
  public saveBooks(data: Book[]) {
    this.set('books', data);
  }

  public getStaff(): Staff[] {
    return this.get<Staff[]>('staff', seedStaff);
  }
  public saveStaff(data: Staff[]) {
    this.set('staff', data);
  }

  public getVisitors(): Visitor[] {
    return this.get<Visitor[]>('visitors', seedVisitors());
  }
  public saveVisitors(data: Visitor[]) {
    this.set('visitors', data);
  }

  public getAuditLogs(): AuditLog[] {
    return this.get<AuditLog[]>('audit_logs', seedAuditLogs());
  }
  public saveAuditLogs(data: AuditLog[]) {
    this.set('audit_logs', data);
  }

  public getTickets(): SupportTicket[] {
    return this.get<SupportTicket[]>('support_tickets', [
      { id: 'tkt-1', studentId: 'LUM-2026-001', studentName: 'Rahul Verma', category: 'Complaint', subject: 'WiFi connection issues', message: 'The WiFi on the Ground floor is disconnecting frequently in the last hour.', status: 'Open', date: '2026-07-12' }
    ]);
  }
  public saveTickets(data: SupportTicket[]) {
    this.set('support_tickets', data);
  }

  public getPlans() {
    return defaultPlans;
  }
}

export const dbStore = new DbStore();
