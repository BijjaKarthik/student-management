import React from 'react';
import { Student, Course, Enrollment, ActivityLog } from '../types';
import { Users, BookOpen, GraduationCap, Award, ArrowUpRight, Activity, Cpu, Database } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  students: Student[];
  courses: Course[];
  enrollments: Enrollment[];
  logs: ActivityLog[];
  onNavigate: (tab: string) => void;
}

export default function Dashboard({ students, courses, enrollments, logs, onNavigate }: DashboardProps) {
  // 1. Dynamic Calculations
  const totalStudents = students.length;
  const totalCourses = courses.length;
  const totalEnrollments = enrollments.length;
  
  const activeStudents = students.filter(s => s.status === 'Active');
  const avgGpa = activeStudents.length > 0 
    ? (activeStudents.reduce((sum, s) => sum + s.gpa, 0) / activeStudents.length).toFixed(2)
    : '0.00';

  // 2. Data for major distribution
  const majorCounts: { [key: string]: number } = {};
  students.forEach(s => {
    majorCounts[s.major] = (majorCounts[s.major] || 0) + 1;
  });
  
  const sortedMajors = Object.entries(majorCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const maxMajorCount = Math.max(...sortedMajors.map(m => m.count), 1);

  // 3. Data for course enrollment
  const courseEnrollmentCounts = courses.map(c => {
    const count = enrollments.filter(e => e.courseId === c.id).length;
    return {
      code: c.code,
      name: c.name,
      count,
      percent: (count / c.maxCapacity) * 100
    };
  }).sort((a, b) => b.count - a.count);

  const maxCourseCount = Math.max(...courseEnrollmentCounts.map(c => c.count), 1);

  return (
    <div className="space-y-6" id="dashboard-container">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 to-slate-800 p-6 rounded-2xl border border-slate-700/50 shadow-sm" id="dashboard-hero">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight">University Academic Console</h1>
          <p className="text-slate-300 text-sm mt-1">
            Real-time control center for students, enrollments, and Spring Boot JPA persistence mappings.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onNavigate('blueprints')}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 transition-all text-slate-200 hover:text-white px-4 py-2 rounded-xl text-sm font-medium shadow-sm"
            id="btn-view-blueprints"
          >
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span>Spring Boot REST API</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="dashboard-kpis">
        {/* Card 1: Students */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ duration: 0.15 }}
          onClick={() => onNavigate('students')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer flex items-start justify-between"
          id="kpi-students"
        >
          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Registered</span>
            <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">{totalStudents}</h3>
            <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
              Active: {activeStudents.length}
            </span>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
        </motion.div>

        {/* Card 2: Courses */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ duration: 0.15 }}
          onClick={() => onNavigate('courses')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer flex items-start justify-between"
          id="kpi-courses"
        >
          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Courses</span>
            <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">{totalCourses}</h3>
            <span className="text-[11px] text-indigo-600 font-medium">
              Across {new Set(courses.map(c => c.department)).size} departments
            </span>
          </div>
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </div>
        </motion.div>

        {/* Card 3: Enrollments */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ duration: 0.15 }}
          onClick={() => onNavigate('enrollments')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer flex items-start justify-between"
          id="kpi-enrollments"
        >
          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Enrollments</span>
            <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">{totalEnrollments}</h3>
            <span className="text-[11px] text-blue-600 font-medium">
              Avg {(totalEnrollments / (totalStudents || 1)).toFixed(1)} courses per student
            </span>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <GraduationCap className="w-6 h-6" />
          </div>
        </motion.div>

        {/* Card 4: Avg GPA */}
        <motion.div 
          whileHover={{ y: -2 }}
          transition={{ duration: 0.15 }}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-start justify-between"
          id="kpi-gpa"
        >
          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Average Active GPA</span>
            <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">{avgGpa}</h3>
            <div className="flex items-center gap-1">
              <span className="text-[11px] text-amber-600 font-medium">Scale: 4.00</span>
            </div>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
        </motion.div>
      </div>

      {/* Grid: Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" id="dashboard-analytics">
        {/* Left: Course Enrollments (3/5 width on desktop) */}
        <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4" id="chart-courses-panel">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900 text-base">Course Enrollee Metrics</h3>
              <p className="text-xs text-slate-500 mt-0.5">Enrolled count and capacity absorption rate.</p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-mono font-medium">
              MySQL Joined View
            </span>
          </div>

          {/* Bar Chart Container */}
          <div className="space-y-3.5 pt-2">
            {courseEnrollmentCounts.map((c, i) => (
              <div key={c.code} className="space-y-1.5" id={`course-bar-${i}`}>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-700 flex items-center gap-2">
                    <span className="font-mono bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px]">
                      {c.code}
                    </span>
                    <span className="truncate max-w-[200px]">{c.name}</span>
                  </span>
                  <span className="text-slate-500 font-mono">
                    <span className="text-slate-900 font-semibold">{c.count}</span> students
                  </span>
                </div>
                
                <div className="relative w-full h-5 bg-slate-100 rounded-lg overflow-hidden border border-slate-200/20">
                  {/* Dynamic progress bar */}
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg transition-all duration-500"
                    style={{ width: `${Math.min((c.count / maxCourseCount) * 100, 100)}%` }}
                  />
                  {/* Absolute display percentage indicator */}
                  <span className="absolute right-2 top-0.5 text-[10px] text-slate-500 font-mono font-medium">
                    {c.percent.toFixed(0)}% Capacity
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Department / Major Distribution (2/5 width on desktop) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4" id="chart-majors-panel">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900 text-base">Major Breakdown</h3>
              <p className="text-xs text-slate-500 mt-0.5">Student headcount distribution by discipline.</p>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-mono font-medium">
              JPA GroupBy
            </span>
          </div>

          <div className="space-y-4 pt-2">
            {sortedMajors.map((m, i) => (
              <div key={m.name} className="flex items-center justify-between gap-4" id={`major-row-${i}`}>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-800 font-medium">{m.name}</span>
                    <span className="text-slate-500 font-mono font-semibold">{m.count}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${(m.count / maxMajorCount) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats Summary */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between gap-4 mt-2">
            <div className="text-center flex-1">
              <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">Main Major</span>
              <span className="text-sm font-semibold text-slate-800 truncate block mt-0.5">
                {sortedMajors[0]?.name || 'N/A'}
              </span>
            </div>
            <div className="w-[1px] h-8 bg-slate-200" />
            <div className="text-center flex-1">
              <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">Total Disciplines</span>
              <span className="text-sm font-semibold text-slate-800 block mt-0.5">
                {sortedMajors.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Activity Logs & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-secondary">
        {/* Logs Feed (2/3 width) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4" id="recent-logs-panel">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-500" />
              <h3 className="font-semibold text-slate-900 text-base">Transaction & Activity Log</h3>
            </div>
            <span className="text-xs text-slate-400">Spring AspectJ / Hibernate Auditing</span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[300px] overflow-y-auto pr-2" id="logs-list">
            {logs.slice(0, 5).map((log, i) => {
              let categoryColor = 'bg-slate-100 text-slate-700 border-slate-200';
              if (log.category === 'student') categoryColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';
              if (log.category === 'course') categoryColor = 'bg-purple-50 text-purple-700 border-purple-100';
              if (log.category === 'enrollment') categoryColor = 'bg-blue-50 text-blue-700 border-blue-100';
              if (log.category === 'system') categoryColor = 'bg-amber-50 text-amber-700 border-amber-100';

              return (
                <div key={log.id} className="py-3 flex items-start gap-3 text-sm first:pt-0 last:pb-0" id={`log-item-${i}`}>
                  <span className={`px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full border ${categoryColor} shrink-0 mt-0.5 font-mono`}>
                    {log.category}
                  </span>
                  <div className="flex-1 space-y-0.5">
                    <p className="font-medium text-slate-800">{log.action}</p>
                    <p className="text-slate-500 text-xs">{log.details}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono shrink-0 mt-0.5">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions Panel (1/3 width) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4" id="quick-actions-panel">
          <h3 className="font-semibold text-slate-900 text-base flex items-center gap-2">
            <span>Direct Operations</span>
          </h3>
          <p className="text-xs text-slate-500">Shortcut controls to manage academic data dynamically.</p>

          <div className="space-y-2.5 pt-2" id="quick-actions-buttons">
            <button 
              onClick={() => onNavigate('students')}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-medium text-xs transition-all text-left"
              id="qa-add-student"
            >
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-500" />
                Add & Edit Student Files
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </button>

            <button 
              onClick={() => onNavigate('courses')}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-medium text-xs transition-all text-left"
              id="qa-add-course"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-500" />
                Register New Course Catalog
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </button>

            <button 
              onClick={() => onNavigate('enrollments')}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-medium text-xs transition-all text-left"
              id="qa-manage-enrollment"
            >
              <span className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-blue-500" />
                Enroll Students & Grade Entry
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </button>

            <button 
              onClick={() => onNavigate('blueprints')}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-emerald-200 hover:border-emerald-300 bg-emerald-50/50 hover:bg-emerald-50 text-emerald-800 hover:text-emerald-900 font-medium text-xs transition-all text-left"
              id="qa-view-blueprints"
            >
              <span className="flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-600" />
                Inspect Spring Boot & SQL API
              </span>
              <ArrowUpRight className="w-4 h-4 text-emerald-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
