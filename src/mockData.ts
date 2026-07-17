import { Student, Course, Enrollment, ActivityLog } from './types';

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-001',
    name: 'Sarah Connor',
    email: 'sarah.connor@university.edu',
    phone: '+1 (555) 019-2834',
    major: 'Computer Science',
    rollNumber: 'CS-2023-0042',
    enrollmentDate: '2023-09-05',
    status: 'Active',
    gpa: 3.85
  },
  {
    id: 'std-002',
    name: 'Marcus Wright',
    email: 'm.wright@university.edu',
    phone: '+1 (555) 014-9821',
    major: 'Mechanical Engineering',
    rollNumber: 'ME-2022-0105',
    enrollmentDate: '2022-09-06',
    status: 'Active',
    gpa: 3.42
  },
  {
    id: 'std-003',
    name: 'John Connor',
    email: 'jconnor@university.edu',
    phone: '+1 (555) 012-4455',
    major: 'Computer Science',
    rollNumber: 'CS-2024-0011',
    enrollmentDate: '2024-09-04',
    status: 'Active',
    gpa: 3.91
  },
  {
    id: 'std-004',
    name: 'Katherine Brewster',
    email: 'kate.b@university.edu',
    phone: '+1 (555) 017-3344',
    major: 'Bio-Medicine',
    rollNumber: 'BM-2023-0087',
    enrollmentDate: '2023-09-05',
    status: 'Active',
    gpa: 3.78
  },
  {
    id: 'std-005',
    name: 'Kyle Reese',
    email: 'kreese@university.edu',
    phone: '+1 (555) 011-8899',
    major: 'Electrical Engineering',
    rollNumber: 'EE-2022-0022',
    enrollmentDate: '2022-09-06',
    status: 'On Leave',
    gpa: 3.12
  },
  {
    id: 'std-006',
    name: 'T-800 Model 101',
    email: 'cyberdyne101@university.edu',
    phone: '+1 (555) 101-2029',
    major: 'Cybernetics & AI',
    rollNumber: 'CY-2021-0001',
    enrollmentDate: '2021-09-01',
    status: 'Graduated',
    gpa: 4.00
  },
  {
    id: 'std-007',
    name: 'Grace Harper',
    email: 'g.harper@university.edu',
    phone: '+1 (555) 013-4411',
    major: 'Computer Science',
    rollNumber: 'CS-2024-0155',
    enrollmentDate: '2024-09-04',
    status: 'Active',
    gpa: 3.65
  },
  {
    id: 'std-008',
    name: 'Danny Dyson',
    email: 'ddyson@university.edu',
    phone: '+1 (555) 015-6677',
    major: 'Cybernetics & AI',
    rollNumber: 'CY-2023-0012',
    enrollmentDate: '2023-09-05',
    status: 'Active',
    gpa: 3.95
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'crs-101',
    code: 'CS-301',
    name: 'Database Management Systems',
    department: 'Computer Science',
    credits: 4,
    instructor: 'Dr. Miles Dyson',
    description: 'Relational database theory, SQL query construction, schema normalization, index structures, and transaction protocols.',
    maxCapacity: 40
  },
  {
    id: 'crs-102',
    code: 'CS-402',
    name: 'Advanced Java Programming',
    department: 'Computer Science',
    credits: 3,
    instructor: 'Prof. Peter Silberman',
    description: 'Object-oriented patterns in Java, multithreading, concurrency utilities, Spring Boot frameworks, and database connectors.',
    maxCapacity: 35
  },
  {
    id: 'crs-103',
    code: 'EE-201',
    name: 'Digital Circuit Design',
    department: 'Electrical Engineering',
    credits: 4,
    instructor: 'Dr. Robert Brewster',
    description: 'Boolean algebra, logic gates, combinational and sequential circuit analysis, and hardware description languages (VHDL).',
    maxCapacity: 30
  },
  {
    id: 'crs-104',
    code: 'CY-501',
    name: 'Neural Network Architectures',
    department: 'Cybernetics & AI',
    credits: 4,
    instructor: 'Dr. Miles Dyson',
    description: 'Deep learning theory, feedforward nets, backpropagation, convolutional layers, transformers, and neural cybernetics safety.',
    maxCapacity: 20
  },
  {
    id: 'crs-105',
    code: 'ME-310',
    name: 'Thermodynamics & Kinetics',
    department: 'Mechanical Engineering',
    credits: 3,
    instructor: 'Prof. Serena Kogan',
    description: 'Laws of thermodynamics, heat engines, chemical equilibrium, phase diagrams, and kinetic rates of materials processing.',
    maxCapacity: 45
  }
];

export const INITIAL_ENROLLMENTS: Enrollment[] = [
  // Sarah Connor Enrollments
  { id: 'enr-001', studentId: 'std-001', courseId: 'crs-101', enrollDate: '2023-09-10', grade: 'A' },
  { id: 'enr-002', studentId: 'std-001', courseId: 'crs-102', enrollDate: '2023-09-10', grade: 'A-' },
  { id: 'enr-003', studentId: 'std-001', courseId: 'crs-104', enrollDate: '2024-02-12', grade: 'B+' },
  
  // Marcus Wright Enrollments
  { id: 'enr-004', studentId: 'std-002', courseId: 'crs-105', enrollDate: '2022-09-12', grade: 'B' },
  { id: 'enr-005', studentId: 'std-002', courseId: 'crs-103', enrollDate: '2023-02-14', grade: 'A-' },
  
  // John Connor Enrollments
  { id: 'enr-006', studentId: 'std-003', courseId: 'crs-101', enrollDate: '2024-09-08', grade: 'A' },
  { id: 'enr-007', studentId: 'std-003', courseId: 'crs-102', enrollDate: '2024-09-08', grade: 'A' },
  { id: 'enr-008', studentId: 'std-003', courseId: 'crs-104', enrollDate: '2024-09-10', grade: 'IP' },
  
  // Katherine Brewster Enrollments
  { id: 'enr-009', studentId: 'std-004', courseId: 'crs-101', enrollDate: '2023-09-08', grade: 'A' },
  { id: 'enr-010', studentId: 'std-004', courseId: 'crs-105', enrollDate: '2023-09-08', grade: 'A-' },
  
  // Kyle Reese Enrollments
  { id: 'enr-011', studentId: 'std-005', courseId: 'crs-103', enrollDate: '2022-09-11', grade: 'B' },
  
  // T-800 Enrollments
  { id: 'enr-012', studentId: 'std-006', courseId: 'crs-101', enrollDate: '2021-09-05', grade: 'A' },
  { id: 'enr-013', studentId: 'std-006', courseId: 'crs-102', enrollDate: '2021-09-05', grade: 'A' },
  { id: 'enr-014', studentId: 'std-006', courseId: 'crs-104', enrollDate: '2021-09-05', grade: 'A' },
  
  // Danny Dyson Enrollments
  { id: 'enr-015', studentId: 'std-008', courseId: 'crs-104', enrollDate: '2023-09-08', grade: 'A' }
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    action: 'Student Graduated',
    details: 'Student T-800 Model 101 status marked as Graduated with Cumulative GPA of 4.00.',
    timestamp: '2026-07-16T14:30:00-07:00',
    category: 'student'
  },
  {
    id: 'log-2',
    action: 'Course Created',
    details: 'New Course: Neural Network Architectures (CY-501) registered by Dr. Miles Dyson.',
    timestamp: '2026-07-16T10:15:00-07:00',
    category: 'course'
  },
  {
    id: 'log-3',
    action: 'Student Enrolled',
    details: 'Sarah Connor enrolled in Database Management Systems (CS-301).',
    timestamp: '2026-07-15T09:45:00-07:00',
    category: 'enrollment'
  },
  {
    id: 'log-4',
    action: 'Grade Finalized',
    details: 'Sarah Connor graded A- in Advanced Java Programming (CS-402).',
    timestamp: '2026-07-15T16:00:00-07:00',
    category: 'enrollment'
  },
  {
    id: 'log-5',
    action: 'System Sync',
    details: 'Spring Data JPA repositories synchronized successfully with local database schema.',
    timestamp: '2026-07-17T00:01:00-07:00',
    category: 'system'
  }
];

// Spring Boot and MySQL Architectural Blueprints
export const ARCHITECTURAL_BLUEPRINTS = {
  mysql_ddl: `/* MySQL DDL Schema definitions for Student Management System */

CREATE DATABASE IF NOT EXISTS university_db;
USE university_db;

-- 1. Students Table
CREATE TABLE students (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(30),
    major VARCHAR(100),
    roll_number VARCHAR(50) NOT NULL UNIQUE,
    enrollment_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL,
    gpa DECIMAL(3,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Courses Table
CREATE TABLE courses (
    id VARCHAR(50) PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    credits INT NOT NULL,
    instructor VARCHAR(100) NOT NULL,
    description TEXT,
    max_capacity INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Enrollments Table
CREATE TABLE enrollments (
    id VARCHAR(50) PRIMARY KEY,
    student_id VARCHAR(50) NOT NULL,
    course_id VARCHAR(50) NOT NULL,
    enroll_date DATE NOT NULL,
    grade VARCHAR(10) DEFAULT 'IP',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT unique_student_course UNIQUE (student_id, course_id)
);

-- 4. Activity Logs Table
CREATE TABLE activity_logs (
    id VARCHAR(50) PRIMARY KEY,
    action VARCHAR(100) NOT NULL,
    details TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    category VARCHAR(50) NOT NULL
);

-- Index optimization for common queries
CREATE INDEX idx_student_roll ON students(roll_number);
CREATE INDEX idx_course_code ON courses(code);
CREATE INDEX idx_enrollment_student ON enrollments(student_id);
CREATE INDEX idx_enrollment_course ON enrollments(course_id);
`,

  spring_entity: `package com.university.sms.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "students")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Student {

    @Id
    @Column(length = 50)
    private String id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(length = 30)
    private String phone;

    @Column(length = 100)
    private String major;

    @Column(name = "roll_number", nullable = false, unique = true, length = 50)
    private String rollNumber;

    @Column(name = "enrollment_date", nullable = false)
    private LocalDate enrollmentDate;

    @Column(nullable = false, length = 20)
    private String status;

    @Column(precision = 3, scale = 2)
    private BigDecimal gpa;
}
`,

  spring_repo: `package com.university.sms.repository;

import com.university.sms.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, String> {

    Optional<Student> findByRollNumber(String rollNumber);

    Optional<Student> findByEmail(String email);

    List<Student> findByMajor(String major);

    List<Student> findByStatus(String status);

    @Query("SELECT s FROM Student s WHERE s.name LIKE %:query% OR s.rollNumber LIKE %:query% OR s.email LIKE %:query%")
    List<Student> searchStudents(@Param("query") String query);

    @Query("SELECT AVG(s.gpa) FROM Student s WHERE s.status = 'Active'")
    Double getAverageActiveGPA();
}
`,

  spring_controller: `package com.university.sms.controller;

import com.university.sms.model.Student;
import com.university.sms.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*") // Allows access from React.js dev server
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    @GetMapping
    public List<Student> getAllStudents(@RequestParam(required = false) String search) {
        if (search != null && !search.isEmpty()) {
            return studentRepository.searchStudents(search);
        }
        return studentRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PrimaryKey @PathVariable String id) {
        return studentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student createStudent(@RequestBody Student student) {
        if (student.getId() == null || student.getId().isEmpty()) {
            student.setId("std-" + UUID.randomUUID().toString().substring(0, 8));
        }
        return studentRepository.save(student);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable String id, @RequestBody Student studentDetails) {
        return studentRepository.findById(id)
                .map(student -> {
                    student.setName(studentDetails.getName());
                    student.setEmail(studentDetails.getEmail());
                    student.setPhone(studentDetails.getPhone());
                    student.setMajor(studentDetails.getMajor());
                    student.setStatus(studentDetails.getStatus());
                    student.setGpa(studentDetails.getGpa());
                    return ResponseEntity.ok(studentRepository.save(student));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable String id) {
        return studentRepository.findById(id)
                .map(student -> {
                    studentRepository.delete(student);
                    return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
`,

  maven_pom: `<!-- Maven pom.xml configuration for the Student Management Backend -->
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.5</version>
        <relativePath/> <!-- lookup parent from repository -->
    </parent>
    
    <groupId>com.university</groupId>
    <artifactId>sms-backend</artifactId>
    <version>1.0.0</version>
    <name>Student Management System Backend</name>
    <description>Spring Boot REST API with Data JPA & MySQL for University Student Systems</description>
    
    <properties>
        <java.version>17</java.version>
    </properties>
    
    <dependencies>
        <!-- Spring Boot Starters -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        
        <!-- MySQL Database Driver -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>
        
        <!-- Project Lombok for Boilerplate reduction -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
        
        <!-- Spring Boot Testing Starter -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>
    
    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
`
};
