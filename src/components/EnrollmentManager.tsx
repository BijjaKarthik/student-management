import React, { useState } from 'react';
import { Student, Course, Enrollment } from '../types';
import { GraduationCap, Plus, Search, Edit2, Trash2, X, AlertCircle, CheckCircle, HelpCircle, BookOpen, UserCheck } from 'lucide-react';

interface EnrollmentManagerProps {
  students: Student[];
  courses: Course[];
  enrollments: Enrollment[];
  onEnrollStudent: (studentId: string, courseId: string) => void;
  onUpdateGrade: (enrollmentId: string, grade: string) => void;
  onUnenrollStudent: (enrollmentId: string) => void;
}

export default function EnrollmentManager({
  students,
  courses,
  enrollments,
  onEnrollStudent,
  onUpdateGrade,
  onUnenrollStudent
}: EnrollmentManagerProps) {
  // UI State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('All');
  
  // Create Enrollment Form State
  const [targetStudentId, setTargetStudentId] = useState('');
  const [targetCourseId, setTargetCourseId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Edit Grade Modal State
  const [isGradeModalOpen, setIsGradeModalOpen] = useState(false);
  const [editingEnrollment, setEditingEnrollment] = useState<Enrollment | null>(null);
  const [selectedGrade, setSelectedGrade] = useState('IP');

  // Delete Confirmation State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingEnrollment, setDeletingEnrollment] = useState<Enrollment | null>(null);

  // Available grades list
  const GRADES_LIST = ['IP', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'D', 'F'];

  // Calculate current capacity count
  const getEnrolledCount = (courseId: string) => {
    return enrollments.filter(e => e.courseId === courseId).length;
  };

  // Enrolling a student validation and action
  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!targetStudentId) {
      setErrorMsg('Please select a student.');
      return;
    }
    if (!targetCourseId) {
      setErrorMsg('Please select a course to register.');
      return;
    }

    // 1. Check for duplicate enrollment
    const isAlreadyEnrolled = enrollments.some(
      e => e.studentId === targetStudentId && e.courseId === targetCourseId
    );
    if (isAlreadyEnrolled) {
      setErrorMsg('Student is already enrolled in this course.');
      return;
    }

    // 2. Check course capacity
    const selectedCourse = courses.find(c => c.id === targetCourseId);
    if (selectedCourse) {
      const currentEnrolled = getEnrolledCount(targetCourseId);
      if (currentEnrolled >= selectedCourse.maxCapacity) {
        setErrorMsg('Selected course is currently at maximum capacity.');
        return;
      }
    }

    // Trigger callback
    onEnrollStudent(targetStudentId, targetCourseId);
    
    // Clear inputs and display message
    const studentName = students.find(s => s.id === targetStudentId)?.name || 'Student';
    const courseCode = selectedCourse?.code || 'Course';
    setSuccessMsg(`Successfully registered ${studentName} into ${courseCode}.`);
    setTargetStudentId('');
    setTargetCourseId('');
  };

  // Edit grade trigger
  const handleOpenGradeModal = (enrollment: Enrollment) => {
    setEditingEnrollment(enrollment);
    setSelectedGrade(enrollment.grade);
    setIsGradeModalOpen(true);
  };

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEnrollment) {
      onUpdateGrade(editingEnrollment.id, selectedGrade);
      setIsGradeModalOpen(false);
      setEditingEnrollment(null);
    }
  };

  // Unenroll student trigger
  const handleOpenDeleteModal = (enrollment: Enrollment) => {
    setDeletingEnrollment(enrollment);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deletingEnrollment) {
      onUnenrollStudent(deletingEnrollment.id);
      setIsDeleteModalOpen(false);
      setDeletingEnrollment(null);
    }
  };

  // Joined view for the table
  const enrichedEnrollments = enrollments.map(enr => {
    const student = students.find(s => s.id === enr.studentId);
    const course = courses.find(c => c.id === enr.courseId);
    return {
      ...enr,
      studentName: student?.name || 'Unknown',
      studentRoll: student?.rollNumber || 'N/A',
      courseCode: course?.code || 'N/A',
      courseTitle: course?.name || 'Unknown Course',
      credits: course?.credits || 0
    };
  });

  // Filter enriched enrollments
  const filteredEnrollments = enrichedEnrollments.filter(enr => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      enr.studentName.toLowerCase().includes(searchLower) ||
      enr.studentRoll.toLowerCase().includes(searchLower) ||
      enr.courseCode.toLowerCase().includes(searchLower) ||
      enr.courseTitle.toLowerCase().includes(searchLower);

    const matchesCourse = selectedCourseFilter === 'All' || enr.courseId === selectedCourseFilter;

    return matchesSearch && matchesCourse;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="enrollment-manager-root">
      {/* LEFT PANEL: Enroll Student Form (4/12 columns on desktop) */}
      <div className="lg:col-span-4 space-y-6" id="enrollment-form-panel">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-slate-950 text-base">Register New Course</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Register students into active curriculums. Enforces database relational keys and checks class capacity thresholds.
          </p>

          <form onSubmit={handleEnrollSubmit} className="space-y-4 pt-2">
            {/* 1. Student Selection */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Select Student *</label>
              <select
                value={targetStudentId}
                onChange={(e) => setTargetStudentId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none cursor-pointer"
                id="select-enroll-student"
              >
                <option value="">-- Choose Student Record --</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.name} ({student.rollNumber} - {student.major})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Course Selection */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Select Course Catalogs *</label>
              <select
                value={targetCourseId}
                onChange={(e) => setTargetCourseId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none cursor-pointer"
                id="select-enroll-course"
              >
                <option value="">-- Choose Course Catalog --</option>
                {courses.map(course => {
                  const enrolledCount = getEnrolledCount(course.id);
                  const isFull = enrolledCount >= course.maxCapacity;
                  return (
                    <option key={course.id} value={course.id} disabled={isFull}>
                      {course.code} - {course.name} ({enrolledCount}/{course.maxCapacity} seats{isFull ? ' - FULL' : ''})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Response Alerts */}
            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl text-xs flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 transition-colors text-white py-2.5 rounded-xl text-xs font-bold shadow-sm cursor-pointer"
              id="submit-register-enrollment"
            >
              Add Registration Record
            </button>
          </form>
        </div>

        {/* Dynamic Credit Policy Help */}
        <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 space-y-2">
          <h4 className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-indigo-600" />
            Weighted Cumulative GPA Guide
          </h4>
          <p className="text-[11px] text-indigo-800/90 leading-relaxed">
            GPA Calculations are automatically updated in real-time when grade values are submitted. Grade values map to traditional university credit-weights: 
            <strong className="text-slate-900 font-mono block mt-1.5">
              A: 4.00 | A-: 3.70 | B+: 3.30 | B: 3.00 | B-: 2.70 | C+: 2.30 | C: 2.00 | D: 1.00 | F: 0.00
            </strong>
          </p>
        </div>
      </div>

      {/* RIGHT PANEL: Enrollments & Grades Directory (8/12 columns on desktop) */}
      <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="enrollments-directory-panel">
        <div className="p-5 border-b border-slate-100 space-y-4" id="enrollment-controls">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Registration & Grade Control</h3>
            <p className="text-xs text-slate-500 mt-0.5">Submit transcript grades and manage enrollment registrations.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by student name, roll number, or course..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                id="enrollment-search"
              />
            </div>

            {/* Course Filter Select */}
            <div className="sm:w-56">
              <select
                value={selectedCourseFilter}
                onChange={(e) => setSelectedCourseFilter(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer"
                id="enrollment-course-filter"
              >
                <option value="All">All Courses</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.code} - {course.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Enrolled Rosters Table */}
        <div className="overflow-x-auto" id="enrollment-table-container">
          <table className="w-full text-left border-collapse" id="enrollment-management-table">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                <th className="p-4">Student Info</th>
                <th className="p-4">Registered Course</th>
                <th className="p-4 text-center">Credits</th>
                <th className="p-4 text-center">Grade Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
              {filteredEnrollments.length > 0 ? (
                filteredEnrollments.map((enr, i) => (
                  <tr key={enr.id} className="hover:bg-slate-50/50 transition-colors" id={`enrollment-row-${enr.id}`}>
                    {/* Student Info */}
                    <td className="p-4">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-900 text-sm block">{enr.studentName}</span>
                        <span className="font-mono text-xs text-indigo-600 bg-indigo-50 border border-indigo-100/50 px-1.5 py-0.5 rounded">
                          {enr.studentRoll}
                        </span>
                      </div>
                    </td>

                    {/* Course details */}
                    <td className="p-4">
                      <div className="space-y-0.5">
                        <span className="font-mono font-bold text-slate-800 text-xs">{enr.courseCode}</span>
                        <span className="text-slate-500 text-[11px] block truncate max-w-[200px]">
                          {enr.courseTitle}
                        </span>
                      </div>
                    </td>

                    {/* Course credits */}
                    <td className="p-4 text-center font-mono text-slate-500">{enr.credits} Credits</td>

                    {/* Grade status */}
                    <td className="p-4 text-center">
                      <span className={`inline-block font-mono font-bold px-2 py-0.5 rounded text-[11px] border ${enr.grade === 'IP' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-slate-50 text-slate-800 border-slate-200'}`}>
                        {enr.grade === 'IP' ? 'In Progress' : enr.grade}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenGradeModal(enr)}
                          className="p-1.5 border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all rounded-lg cursor-pointer flex items-center gap-1.5 text-[10px] font-semibold"
                          title="Update Transcript Grade"
                          id={`btn-grade-${enr.id}`}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Assign Grade</span>
                        </button>
                        <button
                          onClick={() => handleOpenDeleteModal(enr)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all rounded-lg cursor-pointer"
                          title="Unenroll Student"
                          id={`btn-unenroll-${enr.id}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-slate-400">
                    No student registrations found matching your query criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* -------------------- MODALS -------------------- */}

      {/* 1. Assign/Update Grade Modal */}
      {isGradeModalOpen && editingEnrollment && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="grade-edit-modal">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-slate-100 shadow-2xl p-6 space-y-4 text-slate-800">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-600" />
              <h3 className="font-bold text-slate-900 text-lg">Assign Transcript Grade</h3>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs space-y-1">
              <p className="text-slate-500">Student:</p>
              <p className="font-bold text-slate-900 text-sm">
                {editingEnrollment.studentName} ({editingEnrollment.studentRoll})
              </p>
              <p className="text-slate-500 pt-1">Course:</p>
              <p className="font-bold text-slate-900">
                {editingEnrollment.courseCode} - {editingEnrollment.courseTitle}
              </p>
            </div>

            <form onSubmit={handleGradeSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Select Final Grade</label>
                <select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-950 font-mono font-bold focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none cursor-pointer"
                  id="select-grade-val"
                >
                  {GRADES_LIST.map(grade => (
                    <option key={grade} value={grade}>
                      {grade === 'IP' ? 'IP (In Progress)' : `Grade ${grade}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => { setIsGradeModalOpen(false); setEditingEnrollment(null); }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs transition-colors shadow-xs cursor-pointer"
                >
                  Submit Grade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Unenroll Confirmation Dialog */}
      {isDeleteModalOpen && deletingEnrollment && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="unenroll-confirm-modal">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 shadow-2xl p-6 space-y-4 text-slate-800">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="p-2 bg-rose-50 rounded-xl border border-rose-100">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Unenroll Student?</h3>
            </div>
            
            <p className="text-slate-500 text-sm">
              Are you sure you want to unenroll <strong className="text-slate-900">{deletingEnrollment.studentName}</strong> from <strong className="text-slate-900">{deletingEnrollment.courseCode}</strong>? 
              This will erase all transcript registers and grades for this student inside this class catalog immediately.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => { setIsDeleteModalOpen(false); setDeletingEnrollment(null); }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs transition-colors cursor-pointer"
              >
                Keep Enrolled
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-lg text-xs transition-colors shadow-xs cursor-pointer"
              >
                Unenroll Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
