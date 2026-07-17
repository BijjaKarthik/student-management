export type StudentStatus = 'Active' | 'Inactive' | 'On Leave' | 'Graduated';

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  major: string;
  rollNumber: string;
  enrollmentDate: string;
  status: StudentStatus;
  gpa: number;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  department: string;
  credits: number;
  instructor: string;
  description: string;
  maxCapacity: number;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrollDate: string;
  grade: string; // 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'D' | 'F' | 'IP' (In Progress)
}

export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  timestamp: string;
  category: 'student' | 'course' | 'enrollment' | 'system';
}
