import React, { useState } from 'react';
import { Student, StudentStatus, Enrollment, Course } from '../types';
import { Search, Plus, Filter, Edit, Trash2, Eye, X, Phone, Mail, Award, Calendar, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

interface StudentDirectoryProps {
  students: Student[];
  onAddStudent: (student: Omit<Student, 'id' | 'gpa'>) => void;
  onUpdateStudent: (student: Student) => void;
  onDeleteStudent: (id: string) => void;
  enrollments: Enrollment[];
  courses: Course[];
}

export default function StudentDirectory({
  students,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  enrollments,
  courses
}: StudentDirectoryProps) {
  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMajor, setSelectedMajor] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState<'name' | 'gpa' | 'rollNumber' | 'enrollmentDate'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Modal States
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    major: '',
    rollNumber: '',
    enrollmentDate: new Date().toISOString().split('T')[0],
    status: 'Active' as StudentStatus,
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Unique Majors for Filters
  const majors = ['All', ...Array.from(new Set(students.map(s => s.major)))];

  // Search, filter & sort logic
  const filteredStudents = students
    .filter(student => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        student.name.toLowerCase().includes(searchLower) ||
        student.email.toLowerCase().includes(searchLower) ||
        student.rollNumber.toLowerCase().includes(searchLower);
      
      const matchesMajor = selectedMajor === 'All' || student.major === selectedMajor;
      const matchesStatus = selectedStatus === 'All' || student.status === selectedStatus;

      return matchesSearch && matchesMajor && matchesStatus;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'name') comparison = a.name.localeCompare(b.name);
      else if (sortBy === 'gpa') comparison = a.gpa - b.gpa;
      else if (sortBy === 'rollNumber') comparison = a.rollNumber.localeCompare(b.rollNumber);
      else if (sortBy === 'enrollmentDate') comparison = a.enrollmentDate.localeCompare(b.enrollmentDate);

      return sortOrder === 'asc' ? comparison : -comparison;
    });

  const handleSort = (field: 'name' | 'gpa' | 'rollNumber' | 'enrollmentDate') => {
    if (sortBy === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  // Form Validations
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Full Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Invalid Email pattern';
    }
    if (!formData.rollNumber.trim()) {
      errors.rollNumber = 'Roll/Registration Number is required';
    } else if (students.some(s => s.rollNumber === formData.rollNumber && s.id !== currentStudent?.id)) {
      errors.rollNumber = 'Roll number must be unique';
    }
    if (!formData.major.trim()) errors.major = 'Major is required';
    if (!formData.phone.trim()) errors.phone = 'Phone number is required';
    if (!formData.enrollmentDate) errors.enrollmentDate = 'Enrollment Date is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenAdd = () => {
    setCurrentStudent(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      major: 'Computer Science',
      rollNumber: `CS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      enrollmentDate: new Date().toISOString().split('T')[0],
      status: 'Active',
    });
    setFormErrors({});
    setIsAddOpen(true);
  };

  const handleOpenEdit = (student: Student) => {
    setCurrentStudent(student);
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      major: student.major,
      rollNumber: student.rollNumber,
      enrollmentDate: student.enrollmentDate,
      status: student.status,
    });
    setFormErrors({});
    setIsEditOpen(true);
  };

  const handleOpenView = (student: Student) => {
    setCurrentStudent(student);
    setIsViewOpen(true);
  };

  const handleOpenDelete = (student: Student) => {
    setCurrentStudent(student);
    setIsDeleteOpen(true);
  };

  const submitAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    onAddStudent(formData);
    setIsAddOpen(false);
  };

  const submitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !currentStudent) return;
    onUpdateStudent({
      ...currentStudent,
      ...formData
    });
    setIsEditOpen(false);
  };

  const submitDelete = () => {
    if (currentStudent) {
      onDeleteStudent(currentStudent.id);
      setIsDeleteOpen(false);
      setCurrentStudent(null);
    }
  };

  // Student Enrollment details helper
  const getStudentCourses = (studentId: string) => {
    const studentEnrs = enrollments.filter(e => e.studentId === studentId);
    return studentEnrs.map(e => {
      const course = courses.find(c => c.id === e.courseId);
      return {
        ...e,
        courseName: course?.name || 'Unknown Course',
        courseCode: course?.code || 'N/A',
        credits: course?.credits || 0
      };
    });
  };

  // Status badges helpers
  const getStatusBadge = (status: StudentStatus) => {
    switch (status) {
      case 'Active':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full"><CheckCircle2 className="w-3.5 h-3.5" />Active</span>;
      case 'On Leave':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100 rounded-full"><Clock className="w-3.5 h-3.5" />On Leave</span>;
      case 'Graduated':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 rounded-full"><Award className="w-3.5 h-3.5" />Graduated</span>;
      case 'Inactive':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-rose-50 text-rose-700 border border-rose-100 rounded-full"><AlertCircle className="w-3.5 h-3.5" />Inactive</span>;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="student-directory-root">
      {/* Table Header Section */}
      <div className="p-5 border-b border-slate-100 space-y-4" id="directory-controls">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Student Directory</h2>
            <p className="text-xs text-slate-500 mt-0.5">Manage enrollment status, student rosters, academic records, and JPA entities.</p>
          </div>
          <button
            onClick={handleOpenAdd}
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 transition-colors text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm cursor-pointer shrink-0"
            id="btn-add-student"
          >
            <Plus className="w-4 h-4" />
            <span>Add Student</span>
          </button>
        </div>

        {/* Searching and Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3" id="filters-container">
          {/* Search */}
          <div className="relative sm:col-span-6 md:col-span-6">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
              id="student-search-input"
            />
          </div>

          {/* Major Filter */}
          <div className="relative sm:col-span-3 md:col-span-3">
            <select
              value={selectedMajor}
              onChange={(e) => setSelectedMajor(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
              id="filter-major-select"
            >
              <option value="All">All Majors</option>
              {majors.filter(m => m !== 'All').map(major => (
                <option key={major} value={major}>{major}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
              <Filter className="w-3 h-3 mr-1" />
            </div>
          </div>

          {/* Status Filter */}
          <div className="relative sm:col-span-3 md:col-span-3">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
              id="filter-status-select"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Graduated">Graduated</option>
              <option value="Inactive">Inactive</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
              <Filter className="w-3 h-3 mr-1" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto" id="student-table-container">
        <table className="w-full text-left border-collapse" id="students-table">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <th 
                className="p-4 cursor-pointer hover:bg-slate-100 transition-colors select-none"
                onClick={() => handleSort('rollNumber')}
                id="th-roll"
              >
                <div className="flex items-center gap-1">
                  Roll Number {sortBy === 'rollNumber' && (sortOrder === 'asc' ? '↑' : '↓')}
                </div>
              </th>
              <th 
                className="p-4 cursor-pointer hover:bg-slate-100 transition-colors select-none"
                onClick={() => handleSort('name')}
                id="th-name"
              >
                <div className="flex items-center gap-1">
                  Student Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                </div>
              </th>
              <th 
                className="p-4 cursor-pointer hover:bg-slate-100 transition-colors select-none"
                onClick={() => handleSort('enrollmentDate')}
                id="th-date"
              >
                <div className="flex items-center gap-1">
                  Enrollment Date {sortBy === 'enrollmentDate' && (sortOrder === 'asc' ? '↑' : '↓')}
                </div>
              </th>
              <th className="p-4">Major / Discipline</th>
              <th 
                className="p-4 cursor-pointer hover:bg-slate-100 transition-colors select-none"
                onClick={() => handleSort('gpa')}
                id="th-gpa"
              >
                <div className="flex items-center gap-1">
                  GPA {sortBy === 'gpa' && (sortOrder === 'asc' ? '↑' : '↓')}
                </div>
              </th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student, i) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors" id={`student-row-${student.id}`}>
                  {/* Roll number */}
                  <td className="p-4 font-mono font-medium text-slate-900">{student.rollNumber}</td>
                  {/* Name and Email */}
                  <td className="p-4">
                    <div className="space-y-0.5">
                      <div className="font-semibold text-slate-900 text-sm">{student.name}</div>
                      <div className="text-slate-400 font-normal">{student.email}</div>
                    </div>
                  </td>
                  {/* Enrollment date */}
                  <td className="p-4 text-slate-500">{student.enrollmentDate}</td>
                  {/* Major */}
                  <td className="p-4">
                    <span className="bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md font-medium text-[11px]">
                      {student.major}
                    </span>
                  </td>
                  {/* GPA */}
                  <td className="p-4">
                    <span className={`font-mono font-bold text-sm ${student.gpa >= 3.5 ? 'text-emerald-600' : student.gpa >= 3.0 ? 'text-indigo-600' : 'text-slate-600'}`}>
                      {student.gpa.toFixed(2)}
                    </span>
                  </td>
                  {/* Status */}
                  <td className="p-4">{getStatusBadge(student.status)}</td>
                  {/* Actions */}
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleOpenView(student)}
                        className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all rounded-lg cursor-pointer"
                        title="View Details"
                        id={`btn-view-${student.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(student)}
                        className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all rounded-lg cursor-pointer"
                        title="Edit Student"
                        id={`btn-edit-${student.id}`}
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleOpenDelete(student)}
                        className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-all rounded-lg cursor-pointer"
                        title="Delete Student"
                        id={`btn-delete-${student.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="p-10 text-center text-slate-400">
                  No student records match the search or filter query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* -------------------- MODALS -------------------- */}

      {/* Modals Backdrops & Wrapper */}
      
      {/* 1. Add / Edit Modal */}
      {(isAddOpen || isEditOpen) && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="student-form-modal">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900 text-lg">
                {isAddOpen ? 'Add New Student Record' : 'Edit Student File'}
              </h3>
              <button 
                onClick={() => { setIsAddOpen(false); setIsEditOpen(false); }}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={isAddOpen ? submitAdd : submitEdit} className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="e.g., Katherine Brewster"
                  />
                  {formErrors.name && <span className="text-[10px] text-rose-600 font-medium">{formErrors.name}</span>}
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="kate.b@university.edu"
                  />
                  {formErrors.email && <span className="text-[10px] text-rose-600 font-medium">{formErrors.email}</span>}
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="+1 (555) 012-3456"
                  />
                  {formErrors.phone && <span className="text-[10px] text-rose-600 font-medium">{formErrors.phone}</span>}
                </div>

                {/* Major */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Major Discipline *</label>
                  <input
                    type="text"
                    value={formData.major}
                    onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="e.g. Computer Science"
                  />
                  {formErrors.major && <span className="text-[10px] text-rose-600 font-medium">{formErrors.major}</span>}
                </div>

                {/* Roll Number */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Roll/Reg Number *</label>
                  <input
                    type="text"
                    value={formData.rollNumber}
                    onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 font-mono focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                    placeholder="CS-2023-0087"
                  />
                  {formErrors.rollNumber && <span className="text-[10px] text-rose-600 font-medium">{formErrors.rollNumber}</span>}
                </div>

                {/* Enrollment Date */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Enrollment Date *</label>
                  <input
                    type="date"
                    value={formData.enrollmentDate}
                    onChange={(e) => setFormData({ ...formData, enrollmentDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                  />
                  {formErrors.enrollmentDate && <span className="text-[10px] text-rose-600 font-medium">{formErrors.enrollmentDate}</span>}
                </div>

                {/* Status selection */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Academic Status *</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as StudentStatus })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-950 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Graduated">Graduated</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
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
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Detailed View Modal */}
      {isViewOpen && currentStudent && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="student-view-modal">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div>
                <span className="font-mono text-xs text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded font-medium">
                  {currentStudent.rollNumber}
                </span>
                <h3 className="font-bold text-slate-900 text-lg mt-1">Student Profile Details</h3>
              </div>
              <button 
                onClick={() => { setIsViewOpen(false); setCurrentStudent(null); }}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Content */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1 text-slate-800">
              {/* Profile Card Summary */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="space-y-1">
                  <h4 className="text-xl font-bold text-slate-900">{currentStudent.name}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Enrolled on {currentStudent.enrollmentDate}
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="text-center bg-white border border-slate-200 px-3.5 py-1.5 rounded-lg shadow-2xs">
                    <span className="block text-[10px] uppercase font-semibold text-slate-400">GPA</span>
                    <span className="text-base font-bold text-indigo-600 font-mono">
                      {currentStudent.gpa.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-center bg-white border border-slate-200 px-3.5 py-1.5 rounded-lg shadow-2xs">
                    <span className="block text-[10px] uppercase font-semibold text-slate-400">Status</span>
                    <span className="block mt-0.5">{getStatusBadge(currentStudent.status)}</span>
                  </div>
                </div>
              </div>

              {/* Basic Contact Info */}
              <div className="space-y-2.5">
                <h5 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">General Information</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                  <div className="flex items-center gap-2.5 bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400">Email Address</span>
                      <span className="font-medium text-slate-800 text-xs">{currentStudent.email}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400">Contact Number</span>
                      <span className="font-medium text-slate-800 text-xs">{currentStudent.phone}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                    <Award className="w-4 h-4 text-slate-400" />
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400">Declared Major</span>
                      <span className="font-medium text-slate-800 text-xs">{currentStudent.major}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Course Enrollments & Grades History */}
              <div className="space-y-3">
                <h5 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Registered Courses & Term Grades</h5>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                        <th className="p-3">Course Code</th>
                        <th className="p-3">Course Name</th>
                        <th className="p-3 text-center">Credits</th>
                        <th className="p-3 text-right">Grade Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {getStudentCourses(currentStudent.id).length > 0 ? (
                        getStudentCourses(currentStudent.id).map((enr, i) => (
                          <tr key={enr.id} className="hover:bg-slate-50/50" id={`student-view-enrollment-${i}`}>
                            <td className="p-3 font-mono font-medium text-slate-900">{enr.courseCode}</td>
                            <td className="p-3 font-medium">{enr.courseName}</td>
                            <td className="p-3 text-center font-mono">{enr.credits}</td>
                            <td className="p-3 text-right font-semibold font-mono">
                              <span className={`px-2 py-0.5 rounded text-[11px] ${enr.grade === 'IP' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-slate-100 text-slate-800 border border-slate-200'} border`}>
                                {enr.grade === 'IP' ? 'In Progress' : enr.grade}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="p-6 text-center text-slate-400">
                            This student is not enrolled in any courses for the current semester.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Footer Close */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button
                onClick={() => { setIsViewOpen(false); setCurrentStudent(null); }}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Delete Confirmation Dialog */}
      {isDeleteOpen && currentStudent && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="student-delete-modal">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="p-2 bg-rose-50 rounded-xl border border-rose-100">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Remove Student Record?</h3>
            </div>
            
            <p className="text-slate-500 text-sm">
              Are you sure you want to delete the student file for <strong className="text-slate-900">{currentStudent.name}</strong> (<strong className="text-slate-900 font-mono">{currentStudent.rollNumber}</strong>)? 
              This will cascade-delete all of their course enrollment and grade histories from our JPA mock structures. This is irreversible.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => { setIsDeleteOpen(false); setCurrentStudent(null); }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs transition-colors cursor-pointer"
              >
                Keep Record
              </button>
              <button
                onClick={submitDelete}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-lg text-xs transition-colors shadow-xs cursor-pointer"
              >
                Delete Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
