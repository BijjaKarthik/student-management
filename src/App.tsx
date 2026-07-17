import React, { useState, useEffect } from 'react';
import { 
  INITIAL_STUDENTS, 
  INITIAL_COURSES, 
  INITIAL_ENROLLMENTS, 
  INITIAL_LOGS 
} from './mockData';
import { Student, Course, Enrollment, ActivityLog } from './types';
import Dashboard from './components/Dashboard';
import StudentDirectory from './components/StudentDirectory';
import CourseDirectory from './components/CourseDirectory';
import EnrollmentManager from './components/EnrollmentManager';
import SpringBootBlueprint from './components/SpringBootBlueprint';

import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  GraduationCap, 
  Cpu, 
  Database,
  Menu,
  X,
  RefreshCw,
  Github
} from 'lucide-react';

const STORAGE_KEYS = {
  STUDENTS: 'sms_students_data',
  COURSES: 'sms_courses_data',
  ENROLLMENTS: 'sms_enrollments_data',
  LOGS: 'sms_logs_data'
};

// Map grade letters to GPA scale values
const getGradePoints = (grade: string): number => {
  switch (grade.toUpperCase()) {
    case 'A': return 4.0;
    case 'A-': return 3.7;
    case 'B+': return 3.3;
    case 'B': return 3.0;
    case 'B-': return 2.7;
    case 'C+': return 2.3;
    case 'C': return 2.0;
    case 'D': return 1.0;
    case 'F': return 0.0;
    default: return -1; // In Progress / Ungraded
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  // --- STATE WITH LOCAL STORAGE PERSISTENCE ---
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);

  // Initial Load from localStorage or Fallback to pre-populated mockData
  useEffect(() => {
    try {
      const storedStudents = localStorage.getItem(STORAGE_KEYS.STUDENTS);
      const storedCourses = localStorage.getItem(STORAGE_KEYS.COURSES);
      const storedEnrollments = localStorage.getItem(STORAGE_KEYS.ENROLLMENTS);
      const storedLogs = localStorage.getItem(STORAGE_KEYS.LOGS);

      if (storedStudents) setStudents(JSON.parse(storedStudents));
      else setStudents(INITIAL_STUDENTS);

      if (storedCourses) setCourses(JSON.parse(storedCourses));
      else setCourses(INITIAL_COURSES);

      if (storedEnrollments) setEnrollments(JSON.parse(storedEnrollments));
      else setEnrollments(INITIAL_ENROLLMENTS);

      if (storedLogs) setLogs(JSON.parse(storedLogs));
      else setLogs(INITIAL_LOGS);
    } catch (e) {
      console.error('Failed to load storage assets', e);
      setStudents(INITIAL_STUDENTS);
      setCourses(INITIAL_COURSES);
      setEnrollments(INITIAL_ENROLLMENTS);
      setLogs(INITIAL_LOGS);
    }
  }, []);

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    if (students.length > 0) localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    if (courses.length > 0) localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    if (enrollments.length > 0) localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(enrollments));
  }, [enrollments]);

  useEffect(() => {
    if (logs.length > 0) localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
  }, [logs]);

  // --- AUXILIARY HELPERS ---
  
  // Calculate dynamic GPA based on enrolled credits
  const calculateCumulativeGpa = (studentId: string, currentEnrollments: Enrollment[], currentCourses: Course[]): number => {
    const studentGrades = currentEnrollments.filter(e => e.studentId === studentId && e.grade !== 'IP');
    if (studentGrades.length === 0) return 0.0;

    let totalPoints = 0;
    let totalCredits = 0;

    studentGrades.forEach(enr => {
      const course = currentCourses.find(c => c.id === enr.courseId);
      if (course) {
        const gp = getGradePoints(enr.grade);
        if (gp >= 0) {
          totalPoints += gp * course.credits;
          totalCredits += course.credits;
        }
      }
    });

    return totalCredits > 0 ? parseFloat((totalPoints / totalCredits).toFixed(2)) : 0.0;
  };

  // Add Log Entry helper
  const addLogEntry = (action: string, details: string, category: 'student' | 'course' | 'enrollment' | 'system') => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      action,
      details,
      timestamp: new Date().toISOString(),
      category
    };
    setLogs(prev => [newLog, ...prev]);
  };

  // Reset demo back to factory mock data
  const handleResetData = () => {
    if (window.confirm('Are you sure you want to restore the default academic rosters? This clears your custom database inserts.')) {
      localStorage.removeItem(STORAGE_KEYS.STUDENTS);
      localStorage.removeItem(STORAGE_KEYS.COURSES);
      localStorage.removeItem(STORAGE_KEYS.ENROLLMENTS);
      localStorage.removeItem(STORAGE_KEYS.LOGS);
      
      setStudents(INITIAL_STUDENTS);
      setCourses(INITIAL_COURSES);
      setEnrollments(INITIAL_ENROLLMENTS);
      setLogs(INITIAL_LOGS);
      addLogEntry('Database Reset', 'University databases and mock schemas reverted to factory initial states.', 'system');
    }
  };

  // --- CONTROLLER CRUD CORE CALLBACKS ---

  // 1. STUDENT OPERATIONS
  const handleAddStudent = (newStudentData: Omit<Student, 'id' | 'gpa'>) => {
    const newId = `std-${Math.floor(100 + Math.random() * 900)}`;
    const student: Student = {
      ...newStudentData,
      id: newId,
      gpa: 0.00
    };
    setStudents(prev => [student, ...prev]);
    addLogEntry(
      'Student Added', 
      `Registered student ${student.name} (${student.rollNumber}) under Major: ${student.major}.`, 
      'student'
    );
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    addLogEntry(
      'Student Updated', 
      `Modified record file for student ${updatedStudent.name} (${updatedStudent.rollNumber}).`, 
      'student'
    );
  };

  const handleDeleteStudent = (id: string) => {
    const student = students.find(s => s.id === id);
    if (!student) return;

    setStudents(prev => prev.filter(s => s.id !== id));
    // Cascade Delete enrollments for that student
    setEnrollments(prev => prev.filter(e => e.studentId !== id));

    addLogEntry(
      'Student Deleted', 
      `Removed student file for ${student.name} (${student.rollNumber}) and purged corresponding enrollment lines.`, 
      'student'
    );
  };

  // 2. COURSE OPERATIONS
  const handleAddCourse = (newCourseData: Omit<Course, 'id'>) => {
    const newId = `crs-${Math.floor(100 + Math.random() * 900)}`;
    const course: Course = {
      ...newCourseData,
      id: newId
    };
    setCourses(prev => [course, ...prev]);
    addLogEntry(
      'Course Cataloged', 
      `Registered course ${course.code}: ${course.name} under ${course.department} (${course.credits} Credits).`, 
      'course'
    );
  };

  const handleUpdateCourse = (updatedCourse: Course) => {
    setCourses(prev => prev.map(c => c.id === updatedCourse.id ? updatedCourse : c));
    addLogEntry(
      'Course Updated', 
      `Modified curriculum outline for ${updatedCourse.code} (${updatedCourse.name}).`, 
      'course'
    );
  };

  const handleDeleteCourse = (id: string) => {
    const course = courses.find(c => c.id === id);
    if (!course) return;

    setCourses(prev => prev.filter(c => c.id !== id));
    // Cascade delete enrollments in that course
    setEnrollments(prev => prev.filter(e => e.courseId !== id));

    addLogEntry(
      'Course Purged', 
      `Retired course catalogue item ${course.code} (${course.name}). Cascade-purged student registree lists.`, 
      'course'
    );
  };

  // 3. ENROLLMENT & GRADING OPERATIONS
  const handleEnrollStudent = (studentId: string, courseId: string) => {
    const student = students.find(s => s.id === studentId);
    const course = courses.find(c => c.id === courseId);
    if (!student || !course) return;

    const newEnrollment: Enrollment = {
      id: `enr-${Math.floor(100 + Math.random() * 900)}`,
      studentId,
      courseId,
      enrollDate: new Date().toISOString().split('T')[0],
      grade: 'IP' // In Progress initially
    };

    const nextEnrollments = [newEnrollment, ...enrollments];
    setEnrollments(nextEnrollments);

    addLogEntry(
      'Enrollment Formed', 
      `Enrolled ${student.name} into class ${course.code}: ${course.name}.`, 
      'enrollment'
    );
  };

  const handleUpdateGrade = (enrollmentId: string, grade: string) => {
    const enr = enrollments.find(e => e.id === enrollmentId);
    if (!enr) return;

    const student = students.find(s => s.id === enr.studentId);
    const course = courses.find(c => c.id === enr.courseId);
    if (!student || !course) return;

    // 1. Update grade on enrollment
    const nextEnrollments = enrollments.map(e => e.id === enrollmentId ? { ...e, grade } : e);
    setEnrollments(nextEnrollments);

    // 2. Recalculate GPA for the student
    const nextGpa = calculateCumulativeGpa(enr.studentId, nextEnrollments, courses);
    setStudents(prev => prev.map(s => s.id === enr.studentId ? { ...s, gpa: nextGpa } : s));

    addLogEntry(
      'Grade Submitted', 
      `Assigned grade "${grade}" to ${student.name} for course ${course.code}. Recalculated Cumulative GPA: ${nextGpa.toFixed(2)}.`, 
      'enrollment'
    );
  };

  const handleUnenrollStudent = (enrollmentId: string) => {
    const enr = enrollments.find(e => e.id === enrollmentId);
    if (!enr) return;

    const student = students.find(s => s.id === enr.studentId);
    const course = courses.find(c => c.id === enr.courseId);
    if (!student || !course) return;

    // Remove enrollment
    const nextEnrollments = enrollments.filter(e => e.id !== enrollmentId);
    setEnrollments(nextEnrollments);

    // Recalculate GPA without this course
    const nextGpa = calculateCumulativeGpa(enr.studentId, nextEnrollments, courses);
    setStudents(prev => prev.map(s => s.id === enr.studentId ? { ...s, gpa: nextGpa } : s));

    addLogEntry(
      'Enrollment Terminated', 
      `Unregistered student ${student.name} from class list ${course.code}. Cumulative GPA adjusted to: ${nextGpa.toFixed(2)}.`, 
      'enrollment'
    );
  };

  // --- SUB-VIEW CONTROLLER ---
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            students={students} 
            courses={courses} 
            enrollments={enrollments} 
            logs={logs}
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo(0, 0);
            }}
          />
        );
      case 'students':
        return (
          <StudentDirectory 
            students={students} 
            courses={courses}
            enrollments={enrollments}
            onAddStudent={handleAddStudent}
            onUpdateStudent={handleUpdateStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        );
      case 'courses':
        return (
          <CourseDirectory 
            courses={courses}
            students={students}
            enrollments={enrollments}
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
          />
        );
      case 'enrollments':
        return (
          <EnrollmentManager 
            students={students}
            courses={courses}
            enrollments={enrollments}
            onEnrollStudent={handleEnrollStudent}
            onUpdateGrade={handleUpdateGrade}
            onUnenrollStudent={handleUnenrollStudent}
          />
        );
      case 'blueprints':
        return <SpringBootBlueprint />;
      default:
        return <div className="p-8 text-center text-slate-500">View not found.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 antialiased" id="app-root-container">
      
      {/* HEADER: Desktop & Mobile Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs" id="app-header">
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Mobile menu toggle */}
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 -ml-2 text-slate-500 hover:text-slate-900 md:hidden rounded-lg hover:bg-slate-100 cursor-pointer"
              id="sidebar-toggle-btn"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            
            {/* Logo */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('dashboard')} id="brand-logo">
              <div className="p-2 bg-slate-900 text-white rounded-xl shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-slate-950 text-base tracking-tight block">EduManager</span>
                <span className="text-[10px] text-slate-400 font-medium block -mt-1 font-mono uppercase">MySQL & JPA Connected</span>
              </div>
            </div>
          </div>

          {/* Quick Configs */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleResetData}
              className="flex items-center gap-1.5 border border-slate-200 hover:border-slate-300 transition-colors text-slate-500 hover:text-slate-900 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-2xs cursor-pointer"
              title="Reset Simulated Database Structures"
              id="btn-factory-reset"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Rosters</span>
            </button>
          </div>
        </div>
      </header>

      {/* WORKSPACE LAYOUT (Sidebar + Viewport) */}
      <div className="flex-1 flex flex-row relative h-[calc(100vh-64px)] overflow-hidden" id="workspace-layout">
        
        {/* SIDEBAR: Static on desktop, drawer on mobile */}
        <aside 
          className={`
            fixed md:static inset-y-16 md:inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-20 
            transform md:transform-none transition-transform duration-300 ease-in-out flex flex-col justify-between
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
          id="app-sidebar"
        >
          {/* Nav List */}
          <nav className="p-4 space-y-1" id="sidebar-nav-container">
            <h4 className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Academic Modules</h4>
            
            <button
              onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${activeTab === 'dashboard' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
              id="nav-tab-dashboard"
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>Dashboard Overview</span>
            </button>

            <button
              onClick={() => { setActiveTab('students'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${activeTab === 'students' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
              id="nav-tab-students"
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>Student Directories</span>
            </button>

            <button
              onClick={() => { setActiveTab('courses'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${activeTab === 'courses' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
              id="nav-tab-courses"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Course Catalogs</span>
            </button>

            <button
              onClick={() => { setActiveTab('enrollments'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${activeTab === 'enrollments' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
              id="nav-tab-enrollments"
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Rosters & Grading</span>
            </button>

            <div className="h-[1px] bg-slate-150 my-4" />
            <h4 className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono font-semibold">Technical Blueprint</h4>

            <button
              onClick={() => { setActiveTab('blueprints'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${activeTab === 'blueprints' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
              id="nav-tab-blueprints"
            >
              <Cpu className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Spring Boot REST & JPA</span>
            </button>
          </nav>

          {/* Footer of Sidebar */}
          <div className="p-4 border-t border-slate-100 space-y-2 bg-slate-50/50" id="sidebar-footer">
            <div className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-blue-500 font-mono" />
              <span className="text-[10px] text-slate-500 font-semibold font-mono uppercase">Local Session Active</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-normal">
              Changes auto-saved to client-side localStorage structures. Simulate Hibernate schemas cleanly.
            </p>
          </div>
        </aside>

        {/* VIEWPORT CANVAS (Scrollable main workspace) */}
        <main className="flex-1 bg-slate-50 p-4 sm:p-6 overflow-y-auto" id="app-main-viewport">
          {renderTabContent()}
        </main>

      </div>

      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-950/20 backdrop-blur-xs z-10 md:hidden"
          id="mobile-sidebar-overlay"
        />
      )}

    </div>
  );
}
