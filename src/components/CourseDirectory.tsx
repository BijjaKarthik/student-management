import React, { useState } from 'react';
import { Course, Student, Enrollment } from '../types';
import { Search, Plus, Trash2, Edit, Eye, X, BookOpen, User, Users, GraduationCap, School, Info, CheckCircle2 } from 'lucide-react';

interface CourseDirectoryProps {
  courses: Course[];
  students: Student[];
  enrollments: Enrollment[];
  onAddCourse: (course: Omit<Course, 'id'>) => void;
  onUpdateCourse: (course: Course) => void;
  onDeleteCourse: (id: string) => void;
}

export default function CourseDirectory({
  courses,
  students,
  enrollments,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse
}: CourseDirectoryProps) {
  // Filters & State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [currentCourse, setCurrentCourse] = useState<Course | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    department: '',
    credits: 3,
    instructor: '',
    description: '',
    maxCapacity: 30
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Unique departments for filter
  const departments = ['All', ...Array.from(new Set(courses.map(c => c.department)))];

  // Course enrollment counts
  const getEnrollmentCount = (courseId: string) => {
    return enrollments.filter(e => e.courseId === courseId).length;
  };

  // Filter courses
  const filteredCourses = courses.filter(course => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      course.name.toLowerCase().includes(searchLower) ||
      course.code.toLowerCase().includes(searchLower) ||
      course.instructor.toLowerCase().includes(searchLower);

    const matchesDept = selectedDept === 'All' || course.department === selectedDept;

    return matchesSearch && matchesDept;
  });

  // Get enrolled students for detail view
  const getEnrolledStudents = (courseId: string) => {
    const courseEnrs = enrollments.filter(e => e.courseId === courseId);
    return courseEnrs.map(e => {
      const student = students.find(s => s.id === e.studentId);
      return {
        ...student,
        enrollId: e.id,
        enrollDate: e.enrollDate,
        grade: e.grade
      };
    }).filter(s => s.id !== undefined) as (Student & { enrollId: string; enrollDate: string; grade: string })[];
  };

  // Validations
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.code.trim()) {
      errors.code = 'Course Code is required';
    } else if (courses.some(c => c.code.toUpperCase() === formData.code.toUpperCase() && c.id !== currentCourse?.id)) {
      errors.code = 'Course code must be unique';
    }
    if (!formData.name.trim()) errors.name = 'Course Name is required';
    if (!formData.department.trim()) errors.department = 'Department is required';
    if (formData.credits < 1 || formData.credits > 6) errors.credits = 'Credits must be between 1 and 6';
    if (!formData.instructor.trim()) errors.instructor = 'Instructor is required';
    if (formData.maxCapacity < 5 || formData.maxCapacity > 100) errors.maxCapacity = 'Capacity must be between 5 and 100';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenAdd = () => {
    setCurrentCourse(null);
    setFormData({
      code: '',
      name: '',
      department: 'Computer Science',
      credits: 4,
      instructor: '',
      description: '',
      maxCapacity: 30
    });
    setFormErrors({});
    setIsAddOpen(true);
  };

  const handleOpenEdit = (course: Course) => {
    setCurrentCourse(course);
    setFormData({
      code: course.code,
      name: course.name,
      department: course.department,
      credits: course.credits,
      instructor: course.instructor,
      description: course.description,
      maxCapacity: course.maxCapacity
    });
    setFormErrors({});
    setIsEditOpen(true);
  };

  const handleOpenView = (course: Course) => {
    setCurrentCourse(course);
    setIsViewOpen(true);
  };

  const handleOpenDelete = (course: Course) => {
    setCurrentCourse(course);
    setIsDeleteOpen(true);
  };

  const submitAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    onAddCourse({
      ...formData,
      code: formData.code.toUpperCase()
    });
    setIsAddOpen(false);
  };

  const submitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !currentCourse) return;
    onUpdateCourse({
      ...currentCourse,
      ...formData,
      code: formData.code.toUpperCase()
    });
    setIsEditOpen(false);
  };

  const submitDelete = () => {
    if (currentCourse) {
      onDeleteCourse(currentCourse.id);
      setIsDeleteOpen(false);
      setCurrentCourse(null);
    }
  };

  // Department style badges
  const getDeptColor = (dept: string) => {
    switch (dept) {
      case 'Computer Science':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Electrical Engineering':
        return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'Cybernetics & AI':
        return 'bg-teal-50 text-teal-700 border-teal-100';
      case 'Mechanical Engineering':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6" id="course-directory-root">
      {/* Controls Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4" id="course-controls">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Academic Course Catalog</h2>
            <p className="text-xs text-slate-500 mt-0.5">Maintain university curriculums, adjust capacity bounds, and map Java/Hibernate @OneToMany relationships.</p>
          </div>
          <button
            onClick={handleOpenAdd}
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 transition-colors text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm cursor-pointer shrink-0"
            id="btn-add-course"
          >
            <Plus className="w-4 h-4" />
            <span>Register Course</span>
          </button>
        </div>

        {/* Searching & Filtering */}
        <div className="flex flex-col sm:flex-row gap-3" id="course-filters">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by course code, name, or instructor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
              id="course-search-input"
            />
          </div>

          <div className="sm:w-64">
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer"
              id="course-dept-filter"
            >
              <option value="All">All Departments</option>
              {departments.filter(d => d !== 'All').map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Course Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="course-cards-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course, i) => {
            const enrolled = getEnrollmentCount(course.id);
            const fillPercentage = (enrolled / course.maxCapacity) * 100;
            const isFull = enrolled >= course.maxCapacity;

            return (
              <div 
                key={course.id} 
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden relative"
                id={`course-card-${course.id}`}
              >
                {/* Course Header */}
                <div className="p-5 border-b border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs bg-slate-900 text-white px-2.5 py-0.5 rounded font-bold tracking-wider">
                      {course.code}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${getDeptColor(course.department)}`}>
                      {course.department}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 text-base line-clamp-1 hover:text-indigo-600 transition-colors cursor-pointer" onClick={() => handleOpenView(course)}>
                      {course.name}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>{course.instructor}</span>
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {course.description || 'No course description listed. Contact department registrars for course syllabus requirements.'}
                  </p>

                  <div className="space-y-2">
                    {/* Class Capacity Meter */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        Class Capacity
                      </span>
                      <span className="font-mono font-bold text-slate-800">
                        {enrolled} <span className="text-slate-400">/ {course.maxCapacity}</span>
                      </span>
                    </div>

                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${isFull ? 'bg-rose-500' : fillPercentage > 85 ? 'bg-amber-500' : 'bg-indigo-600'}`}
                        style={{ width: `${Math.min(fillPercentage, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium flex items-center gap-1 font-mono">
                    <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{course.credits} Credits</span>
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenView(course)}
                      className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-200 cursor-pointer"
                      title="View Class List"
                      id={`btn-view-course-${course.id}`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleOpenEdit(course)}
                      className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-200 cursor-pointer"
                      title="Edit Course"
                      id={`btn-edit-course-${course.id}`}
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleOpenDelete(course)}
                      className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-200 cursor-pointer"
                      title="Delete Course"
                      id={`btn-delete-course-${course.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full bg-white p-10 text-center border border-slate-200 rounded-2xl text-slate-400">
            No academic courses found matching your query criteria.
          </div>
        )}
      </div>

      {/* -------------------- MODALS -------------------- */}

      {/* 1. Course Add / Edit Modal */}
      {(isAddOpen || isEditOpen) && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="course-form-modal">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900 text-lg">
                {isAddOpen ? 'Add New Course Offering' : 'Edit Course Information'}
              </h3>
              <button 
                onClick={() => { setIsAddOpen(false); setIsEditOpen(false); }}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={isAddOpen ? submitAdd : submitEdit} className="p-6 space-y-4 overflow-y-auto flex-1 text-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Code */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Course Code *</label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 font-mono uppercase focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="e.g. CS-301"
                  />
                  {formErrors.code && <span className="text-[10px] text-rose-600 font-medium">{formErrors.code}</span>}
                </div>

                {/* Credits */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Academic Credits *</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={formData.credits}
                    onChange={(e) => setFormData({ ...formData, credits: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 font-mono focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="e.g. 4"
                  />
                  {formErrors.credits && <span className="text-[10px] text-rose-600 font-medium">{formErrors.credits}</span>}
                </div>

                {/* Name */}
                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Course Title *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="e.g. Database Management Systems"
                  />
                  {formErrors.name && <span className="text-[10px] text-rose-600 font-medium">{formErrors.name}</span>}
                </div>

                {/* Instructor */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Lead Instructor *</label>
                  <input
                    type="text"
                    value={formData.instructor}
                    onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="Dr. Miles Dyson"
                  />
                  {formErrors.instructor && <span className="text-[10px] text-rose-600 font-medium">{formErrors.instructor}</span>}
                </div>

                {/* Capacity */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Student Seat Limit *</label>
                  <input
                    type="number"
                    min="5"
                    max="100"
                    value={formData.maxCapacity}
                    onChange={(e) => setFormData({ ...formData, maxCapacity: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 font-mono focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="e.g. 40"
                  />
                  {formErrors.maxCapacity && <span className="text-[10px] text-rose-600 font-medium">{formErrors.maxCapacity}</span>}
                </div>

                {/* Department Selection */}
                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Department *</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none cursor-pointer"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Electrical Engineering">Electrical Engineering</option>
                    <option value="Cybernetics & AI">Cybernetics & AI</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                  </select>
                </div>

                {/* Description */}
                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Course Syllabus / Description</label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none resize-none"
                    placeholder="Write a summary about this curriculum..."
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => { setIsAddOpen(false); setIsEditOpen(false); }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs transition-colors shadow-xs cursor-pointer"
                >
                  Save Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Detailed Class List View Modal */}
      {isViewOpen && currentCourse && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="course-view-modal">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div>
                <span className="font-mono text-xs text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
                  {currentCourse.code}
                </span>
                <h3 className="font-bold text-slate-900 text-lg mt-1">{currentCourse.name}</h3>
              </div>
              <button 
                onClick={() => { setIsViewOpen(false); setCurrentCourse(null); }}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto flex-1">
              {/* Course Meta Info */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="block text-[10px] text-slate-400 font-semibold uppercase">Instructor</span>
                  <span className="font-bold text-slate-800 text-sm">{currentCourse.instructor}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-semibold uppercase">Department</span>
                  <span className="font-bold text-slate-800 text-sm">{currentCourse.department}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-semibold uppercase">Credits</span>
                  <span className="font-mono font-bold text-slate-800 text-sm">{currentCourse.credits} Unit(s)</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-semibold uppercase">Total Seats</span>
                  <span className="font-mono font-bold text-slate-800 text-sm">
                    {getEnrollmentCount(currentCourse.id)} / {currentCourse.maxCapacity} Enrolled
                  </span>
                </div>
              </div>

              {/* Class list table */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                  <School className="w-4 h-4 text-slate-400" />
                  Currently Enrolled Student Rosters
                </h4>

                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                        <th className="p-3">Roll Number</th>
                        <th className="p-3">Student Name</th>
                        <th className="p-3">Declared Major</th>
                        <th className="p-3 text-right">Grade Assigned</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {getEnrolledStudents(currentCourse.id).length > 0 ? (
                        getEnrolledStudents(currentCourse.id).map((student, i) => (
                          <tr key={student.id} className="hover:bg-slate-50/50" id={`enrolled-student-${i}`}>
                            <td className="p-3 font-mono font-medium text-slate-900">{student.rollNumber}</td>
                            <td className="p-3">
                              <div className="font-semibold text-slate-900">{student.name}</div>
                              <div className="text-[10px] text-slate-400 font-normal">{student.email}</div>
                            </td>
                            <td className="p-3 font-medium text-slate-500">{student.major}</td>
                            <td className="p-3 text-right font-mono font-bold text-slate-800">
                              <span className={`px-2 py-0.5 rounded text-[11px] ${student.grade === 'IP' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-slate-100 text-slate-800 border border-slate-200'} border`}>
                                {student.grade === 'IP' ? 'In Progress' : student.grade}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="p-10 text-center text-slate-400 font-medium">
                            No student enrollments listed for this course catalogue yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button
                onClick={() => { setIsViewOpen(false); setCurrentCourse(null); }}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer"
              >
                Close Rosters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Course Delete Confirmation Dialog */}
      {isDeleteOpen && currentCourse && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="course-delete-modal">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="p-2 bg-rose-50 rounded-xl border border-rose-100">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Retire Course Offering?</h3>
            </div>
            
            <p className="text-slate-500 text-sm">
              Are you sure you want to remove the curriculum catalog for <strong className="text-slate-900">{currentCourse.name}</strong> (<strong className="text-slate-900 font-mono">{currentCourse.code}</strong>)? 
              This will cascade-delete all of the registered student enrollments from this class roster. This is irreversible.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => { setIsDeleteOpen(false); setCurrentCourse(null); }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs transition-colors cursor-pointer"
              >
                Keep Catalog
              </button>
              <button
                onClick={submitDelete}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-lg text-xs transition-colors shadow-xs cursor-pointer"
              >
                Delete Course
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
