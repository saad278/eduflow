
import React, { useEffect, useState } from "react";
import {
  LayoutDashboard, BookOpen, GraduationCap, ClipboardList,
  Users, Plus, Search, Bell, Menu, X, ChevronRight,
  Clock, Play, CheckCircle2, Circle, Star, BookMarked,
  Pencil, Trash2, Video, CalendarDays, ArrowRight,
  TrendingUp, Award, Settings, LogOut, MoreHorizontal,
  FileText, BarChart3, UserRound, Filter
} from "lucide-react";
import "./App.css";

const initialCourses = [
  {
    id: 1,
    title: "Complete React Developer",
    category: "Development",
    instructor: "Sarah Johnson",
    level: "Intermediate",
    duration: "18 hours",
    lessons: [
      { id: 1, title: "Introduction to React", duration: "25 min", completed: true },
      { id: 2, title: "Components and Props", duration: "35 min", completed: true },
      { id: 3, title: "React Hooks", duration: "45 min", completed: false },
      { id: 4, title: "State Management", duration: "40 min", completed: false },
      { id: 5, title: "Building Your First App", duration: "60 min", completed: false }
    ],
    description: "Learn React from the fundamentals to advanced application development. Build real-world projects and master modern React techniques.",
    rating: 4.9,
    students: 1250,
    color: "purple",
    enrolled: true
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    category: "Design",
    instructor: "Michael Chen",
    level: "Beginner",
    duration: "12 hours",
    lessons: [
      { id: 1, title: "Design Fundamentals", duration: "30 min", completed: true },
      { id: 2, title: "Color and Typography", duration: "40 min", completed: true },
      { id: 3, title: "Wireframing", duration: "35 min", completed: false },
      { id: 4, title: "Prototyping", duration: "50 min", completed: false }
    ],
    description: "Explore user interface and user experience design, from wireframes to interactive prototypes.",
    rating: 4.8,
    students: 980,
    color: "orange",
    enrolled: true
  },
  {
    id: 3,
    title: "Python Programming",
    category: "Development",
    instructor: "David Miller",
    level: "Beginner",
    duration: "15 hours",
    lessons: [
      { id: 1, title: "Python Basics", duration: "30 min", completed: false },
      { id: 2, title: "Variables and Data Types", duration: "35 min", completed: false },
      { id: 3, title: "Functions", duration: "45 min", completed: false }
    ],
    description: "Start programming with Python and learn essential programming concepts through practical exercises.",
    rating: 4.7,
    students: 2100,
    color: "blue",
    enrolled: false
  },
  {
    id: 4,
    title: "Digital Marketing Strategy",
    category: "Marketing",
    instructor: "Emily Wilson",
    level: "Intermediate",
    duration: "10 hours",
    lessons: [
      { id: 1, title: "Marketing Fundamentals", duration: "25 min", completed: false },
      { id: 2, title: "Social Media Marketing", duration: "40 min", completed: false },
      { id: 3, title: "SEO Fundamentals", duration: "35 min", completed: false }
    ],
    description: "Develop practical digital marketing skills and learn how to create effective online campaigns.",
    rating: 4.6,
    students: 760,
    color: "green",
    enrolled: false
  },
  {
    id: 5,
    title: "Data Analysis with Excel",
    category: "Business",
    instructor: "James Brown",
    level: "Beginner",
    duration: "8 hours",
    lessons: [
      { id: 1, title: "Excel Essentials", duration: "30 min", completed: false },
      { id: 2, title: "Working with Formulas", duration: "45 min", completed: false },
      { id: 3, title: "Charts and Reports", duration: "40 min", completed: false }
    ],
    description: "Learn how to organize, analyze, and visualize data using Microsoft Excel.",
    rating: 4.8,
    students: 1500,
    color: "teal",
    enrolled: false
  },
  {
    id: 6,
    title: "Business Management",
    category: "Business",
    instructor: "Robert Taylor",
    level: "Advanced",
    duration: "14 hours",
    lessons: [
      { id: 1, title: "Management Principles", duration: "30 min", completed: false },
      { id: 2, title: "Leadership Skills", duration: "45 min", completed: false },
      { id: 3, title: "Strategic Planning", duration: "50 min", completed: false }
    ],
    description: "Understand business operations, leadership, and strategic decision-making.",
    rating: 4.7,
    students: 540,
    color: "pink",
    enrolled: false
  }
];

const initialAssignments = [
  { id: 1, title: "Build a React Component", course: "Complete React Developer", due: "2026-12-16", status: "Pending" },
  { id: 2, title: "Create a Wireframe", course: "UI/UX Design Masterclass", due: "2026-12-18", status: "Submitted" },
  { id: 3, title: "React Hooks Exercise", course: "Complete React Developer", due: "2026-12-20", status: "Pending" },
  { id: 4, title: "Design a Landing Page", course: "UI/UX Design Masterclass", due: "2026-12-22", status: "Pending" }
];

const initialStudents = [
  { id: 1, name: "Alex Morgan", email: "alex@example.com", course: "Complete React Developer", progress: 65, status: "Active" },
  { id: 2, name: "Jessica Lee", email: "jessica@example.com", course: "UI/UX Design Masterclass", progress: 80, status: "Active" },
  { id: 3, name: "Daniel Smith", email: "daniel@example.com", course: "Python Programming", progress: 30, status: "Active" },
  { id: 4, name: "Sophia Brown", email: "sophia@example.com", course: "Digital Marketing Strategy", progress: 100, status: "Completed" }
];

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "catalog", label: "Course Catalog", icon: BookOpen },
  { id: "learning", label: "My Learning", icon: GraduationCap },
  { id: "assignments", label: "Assignments", icon: ClipboardList },
  { id: "instructor", label: "Instructor Studio", icon: Video },
  { id: "students", label: "Students", icon: Users }
];

const pageTitles = {
  dashboard: "Dashboard",
  catalog: "Course Catalog",
  learning: "My Learning",
  assignments: "Assignments",
  instructor: "Instructor Studio",
  students: "Students"
};

function useEducationData() {
  const [courses, setCourses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("eduflow-courses")) || initialCourses;
    } catch {
      return initialCourses;
    }
  });

  const [assignments, setAssignments] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("eduflow-assignments")) || initialAssignments;
    } catch {
      return initialAssignments;
    }
  });

  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("eduflow-students")) || initialStudents;
    } catch {
      return initialStudents;
    }
  });

  useEffect(() => {
    localStorage.setItem("eduflow-courses", JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem("eduflow-assignments", JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem("eduflow-students", JSON.stringify(students));
  }, [students]);

  return {
    courses, setCourses,
    assignments, setAssignments,
    students, setStudents
  };
}

function courseProgress(course) {
  const total = course.lessons.length;
  if (!total) return 0;
  return Math.round(
    course.lessons.filter(lesson => lesson.completed).length / total * 100
  );
}

function Badge({ children, type = "" }) {
  return <span className={`badge ${type}`}>{children}</span>;
}

function ProgressBar({ value }) {
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  );
}

function CourseCard({ course, onOpen, onEnroll, showProgress = false }) {
  const progress = courseProgress(course);

  return (
    <article className="course-card">
      <div className={`course-cover ${course.color}`}>
        <div className="cover-decoration" />
        <div className="cover-icon"><BookOpen size={31} /></div>
        <span className="cover-category">{course.category}</span>
      </div>
      <div className="course-body">
        <div className="course-meta">
          <Badge>{course.level}</Badge>
          <span><Star size={13} fill="#f5b544" color="#f5b544" /> {course.rating}</span>
        </div>
        <h3>{course.title}</h3>
        <p className="instructor-name">By {course.instructor}</p>
        <div className="course-info">
          <span><BookMarked size={14} /> {course.lessons.length} lessons</span>
          <span><Clock size={14} /> {course.duration}</span>
        </div>
        {showProgress && (
          <div className="course-progress">
            <div className="progress-label">
              <span>Your progress</span><strong>{progress}%</strong>
            </div>
            <ProgressBar value={progress} />
          </div>
        )}
        <div className="course-footer">
          {showProgress ? (
            <button className="btn btn-primary btn-full" onClick={() => onOpen(course)}>
              Continue Learning <ArrowRight size={15} />
            </button>
          ) : course.enrolled ? (
            <button className="btn btn-primary btn-full" onClick={() => onOpen(course)}>
              Open Course <ArrowRight size={15} />
            </button>
          ) : (
            <button className="btn btn-outline btn-full" onClick={() => onEnroll(course.id)}>
              Enroll Now <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function CourseModal({ course, onClose, onToggleLesson }) {
  const [selectedLesson, setSelectedLesson] = useState(course.lessons[0]);
  const progress = courseProgress(course);

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="course-modal" onMouseDown={e => e.stopPropagation()}>
        <div className="modal-top">
          <div>
            <Badge>{course.category}</Badge>
            <h2>{course.title}</h2>
            <p>Instructor: {course.instructor}</p>
          </div>
          <button className="icon-btn" onClick={onClose}><X /></button>
        </div>

        <div className="lesson-player">
          <div className="player-content">
            <div className="play-circle"><Play size={30} fill="currentColor" /></div>
            <span>LESSON PREVIEW</span>
            <h3>{selectedLesson?.title}</h3>
            <p>Learning content preview</p>
          </div>
        </div>

        <div className="lesson-progress">
          <div className="progress-label">
            <strong>Course progress</strong>
            <span>{progress}% completed</span>
          </div>
          <ProgressBar value={progress} />
        </div>

        <h3 className="curriculum-title">Course curriculum</h3>
        <div className="lesson-list">
          {course.lessons.map((lesson, index) => (
            <div
              key={lesson.id}
              className={`lesson-row ${selectedLesson?.id === lesson.id ? "selected" : ""}`}
              onClick={() => setSelectedLesson(lesson)}
            >
              <div className="lesson-number">
                {lesson.completed
                  ? <CheckCircle2 size={19} className="completed-icon" />
                  : <Circle size={19} />}
              </div>
              <div className="lesson-name">
                <strong>{index + 1}. {lesson.title}</strong>
                <span>{lesson.duration}</span>
              </div>
              <button
                className={`lesson-action ${lesson.completed ? "done" : ""}`}
                onClick={e => {
                  e.stopPropagation();
                  onToggleLesson(course.id, lesson.id);
                }}
              >
                {lesson.completed ? "Completed" : "Mark complete"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CourseForm({ course, onClose, onSave }) {
  const [form, setForm] = useState({
    title: course?.title || "",
    category: course?.category || "Development",
    instructor: course?.instructor || "Admin Instructor",
    level: course?.level || "Beginner",
    duration: course?.duration || "",
    description: course?.description || ""
  });

  const submit = e => {
    e.preventDefault();
    onSave({
      ...form,
      id: course?.id || Date.now(),
      rating: course?.rating || 5,
      students: course?.students || 0,
      color: course?.color || "blue",
      enrolled: course?.enrolled || false,
      lessons: course?.lessons || [
        { id: 1, title: "Introduction", duration: "20 min", completed: false },
        { id: 2, title: "Getting Started", duration: "30 min", completed: false },
        { id: 3, title: "Practical Exercise", duration: "40 min", completed: false }
      ]
    });
  };

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="form-modal" onMouseDown={e => e.stopPropagation()}>
        <div className="modal-top">
          <div>
            <h2>{course ? "Edit Course" : "Create New Course"}</h2>
            <p>Enter the course information.</p>
          </div>
          <button className="icon-btn" onClick={onClose}><X /></button>
        </div>
        <form onSubmit={submit} className="modal-form">
          <label>Course title
            <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Enter course title" />
          </label>
          <div className="form-two">
            <label>Category
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {["Development", "Design", "Business", "Marketing", "Science"].map(x => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label>Level
              <select value={form.level} onChange={e => setForm({ ...form, level: e.target.value })}>
                {["Beginner", "Intermediate", "Advanced"].map(x => <option key={x}>{x}</option>)}
              </select>
            </label>
          </div>
          <label>Instructor
            <input required value={form.instructor} onChange={e => setForm({ ...form, instructor: e.target.value })} />
          </label>
          <label>Duration
            <input required value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} placeholder="e.g. 10 hours" />
          </label>
          <label>Description
            <textarea required rows="4" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </label>
          <div className="modal-actions">
            <button type="button" className="btn btn-light" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Course</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Dashboard({ courses, assignments, students, onNavigate, onOpenCourse }) {
  const enrolled = courses.filter(c => c.enrolled);
  const completed = enrolled.filter(c => courseProgress(c) === 100).length;
  const avgProgress = enrolled.length
    ? Math.round(enrolled.reduce((sum, c) => sum + courseProgress(c), 0) / enrolled.length)
    : 0;

  return (
    <>
      <div className="welcome-banner">
        <div>
          <span className="eyebrow">YOUR LEARNING SPACE</span>
          <h2>Learn something new today!</h2>
          <p>Keep building your skills. Every lesson brings you closer to your goals.</p>
          <button className="btn banner-btn" onClick={() => onNavigate("catalog")}>
            Explore Courses <ArrowRight size={16} />
          </button>
        </div>
        <div className="banner-art"><GraduationCap size={100} strokeWidth={1.2} /></div>
      </div>

      <div className="stats-grid">
        <StatCard icon={BookOpen} label="Enrolled Courses" value={enrolled.length} note="Courses in your learning list" color="blue" />
        <StatCard icon={CheckCircle2} label="Completed Courses" value={completed} note="Successfully completed" color="green" />
        <StatCard icon={TrendingUp} label="Average Progress" value={`${avgProgress}%`} note="Across your enrolled courses" color="purple" />
        <StatCard icon={ClipboardList} label="Assignments" value={assignments.filter(a => a.status === "Pending").length} note="Awaiting submission" color="orange" />
      </div>

      <div className="section-heading">
        <div><h2>Continue Learning</h2><p>Pick up where you left off.</p></div>
        <button className="text-link" onClick={() => onNavigate("learning")}>View all <ChevronRight size={15} /></button>
      </div>

      <div className="course-grid dashboard-courses">
        {enrolled.slice(0, 2).map(course => (
          <CourseCard key={course.id} course={course} onOpen={onOpenCourse} showProgress />
        ))}
        {enrolled.length === 0 && <p className="empty">You haven't enrolled in any courses yet.</p>}
      </div>

      <div className="dashboard-bottom">
        <div className="content-panel">
          <div className="section-heading compact">
            <div><h2>Upcoming Assignments</h2><p>Keep track of your deadlines.</p></div>
            <button className="text-link" onClick={() => onNavigate("assignments")}>View all</button>
          </div>
          {assignments.filter(a => a.status === "Pending").slice(0, 3).map(item => (
            <div className="assignment-row" key={item.id}>
              <div className="assignment-icon"><FileText size={17} /></div>
              <div className="assignment-info">
                <strong>{item.title}</strong>
                <span>{item.course}</span>
              </div>
              <span className="due-date"><CalendarDays size={13} /> {item.due}</span>
            </div>
          ))}
          {assignments.filter(a => a.status === "Pending").length === 0 && <p className="empty">No pending assignments.</p>}
        </div>

        <div className="content-panel achievement-panel">
          <div className="achievement-icon"><Award size={32} /></div>
          <h3>Your Learning Journey</h3>
          <p>You've enrolled in {enrolled.length} courses. Keep going to achieve your learning goals!</p>
          <div className="achievement-stat">
            <strong>{students.length}</strong>
            <span>Demo students in the platform</span>
          </div>
        </div>
      </div>
    </>
  );
}

function StatCard({ icon: Icon, label, value, note, color }) {
  return (
    <div className="stat-card">
      <div className="stat-header">
        <span>{label}</span>
        <div className={`stat-icon ${color}`}><Icon size={19} /></div>
      </div>
      <strong className="stat-value">{value}</strong>
      <span className="stat-note">{note}</span>
    </div>
  );
}

function Assignments({ assignments, setAssignments }) {
  const [filter, setFilter] = useState("All");

  const visible = assignments.filter(a => filter === "All" || a.status === filter);

  const toggleStatus = item => {
    setAssignments(prev => prev.map(a =>
      a.id === item.id
        ? { ...a, status: a.status === "Pending" ? "Submitted" : "Pending" }
        : a
    ));
  };

  return (
    <div className="content-panel">
      <div className="toolbar">
        <div><h2>My Assignments</h2><p>Manage your coursework and deadlines.</p></div>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option>All</option><option>Pending</option><option>Submitted</option>
        </select>
      </div>
      <div className="assignment-table">
        <div className="table-header"><span>Assignment</span><span>Course</span><span>Due Date</span><span>Status</span><span>Action</span></div>
        {visible.map(item => (
          <div className="table-row" key={item.id}>
            <strong>{item.title}</strong>
            <span>{item.course}</span>
            <span>{item.due}</span>
            <Badge type={item.status === "Submitted" ? "success" : "warning"}>{item.status}</Badge>
            <button className="small-action" onClick={() => toggleStatus(item)}>
              {item.status === "Pending" ? "Submit" : "Undo"}
            </button>
          </div>
        ))}
        {visible.length === 0 && <p className="empty">No assignments found.</p>}
      </div>
    </div>
  );
}

function InstructorStudio({ courses, setCourses, onEdit, onCreate }) {
  const removeCourse = id => {
    if (window.confirm("Delete this course?")) {
      setCourses(prev => prev.filter(c => c.id !== id));
    }
  };

  return (
    <div className="content-panel">
      <div className="toolbar">
        <div><h2>Your Courses</h2><p>Create and manage your educational content.</p></div>
        <button className="btn btn-primary" onClick={onCreate}><Plus size={16} /> Create Course</button>
      </div>
      <div className="instructor-list">
        {courses.map(course => (
          <div className="instructor-row" key={course.id}>
            <div className={`mini-course-icon ${course.color}`}><BookOpen size={20} /></div>
            <div className="instructor-course-info">
              <strong>{course.title}</strong>
              <span>{course.category} · {course.lessons.length} lessons · {course.instructor}</span>
            </div>
            <span className="student-count"><Users size={14} /> {course.students}</span>
            <button className="icon-btn" title="Edit course" onClick={() => onEdit(course)}><Pencil size={16} /></button>
            <button className="icon-btn danger" title="Delete course" onClick={() => removeCourse(course.id)}><Trash2 size={16} /></button>
          </div>
        ))}
        {courses.length === 0 && <p className="empty">No courses available. Create your first course.</p>}
      </div>
    </div>
  );
}

function Students({ students }) {
  const [search, setSearch] = useState("");
  const filtered = students.filter(s =>
    `${s.name} ${s.email} ${s.course}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="content-panel">
      <div className="toolbar">
        <div><h2>Student Directory</h2><p>Monitor student enrollment and learning progress.</p></div>
        <div className="search-field"><Search size={16} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search students..." /></div>
      </div>
      <div className="student-list">
        <div className="student-header"><span>Student</span><span>Course</span><span>Progress</span><span>Status</span></div>
        {filtered.map(student => (
          <div className="student-row" key={student.id}>
            <div className="student-identity">
              <div className="student-avatar">{student.name.split(" ").map(n => n[0]).join("")}</div>
              <div><strong>{student.name}</strong><span>{student.email}</span></div>
            </div>
            <span>{student.course}</span>
            <div className="student-progress">
              <strong>{student.progress}%</strong><ProgressBar value={student.progress} />
            </div>
            <Badge type={student.status === "Completed" ? "success" : "info"}>{student.status}</Badge>
          </div>
        ))}
        {filtered.length === 0 && <p className="empty">No students found.</p>}
      </div>
    </div>
  );
}

function Catalog({ courses, onOpen, onEnroll }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Development", "Design", "Business", "Marketing", "Science"];
  const visible = courses.filter(course =>
    (category === "All" || course.category === category) &&
    `${course.title} ${course.instructor}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="catalog-banner">
        <div><h2>Discover your next skill</h2><p>Explore expert-led courses and learn at your own pace.</p></div>
        <BookOpen size={54} />
      </div>
      <div className="catalog-toolbar">
        <div className="search-field"><Search size={17} /><input placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <div className="category-filters">
          {categories.map(c => (
            <button key={c} className={category === c ? "filter-active" : ""} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="section-heading"><div><h2>Explore Courses</h2><p>{visible.length} courses available</p></div></div>
      <div className="course-grid">
        {visible.map(course => (
          <CourseCard key={course.id} course={course} onOpen={onOpen} onEnroll={onEnroll} />
        ))}
        {visible.length === 0 && <p className="empty">No courses match your search.</p>}
      </div>
    </>
  );
}

export default function App() {
  const {
    courses, setCourses,
    assignments, setAssignments,
    students
  } = useEducationData();

  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courseForm, setCourseForm] = useState(null);

  useEffect(() => {
    if (selectedCourse) {
      const updated = courses.find(c => c.id === selectedCourse.id);
      if (updated) setSelectedCourse(updated);
      else setSelectedCourse(null);
    }
  }, [courses]);

  const navigate = page => {
    setActive(page);
    setSidebarOpen(false);
  };

  const enroll = id => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, enrolled: true } : c));
  };

  const toggleLesson = (courseId, lessonId) => {
    setCourses(prev => prev.map(course =>
      course.id === courseId
        ? {
            ...course,
            lessons: course.lessons.map(lesson =>
              lesson.id === lessonId
                ? { ...lesson, completed: !lesson.completed }
                : lesson
            )
          }
        : course
    ));
  };

  const saveCourse = course => {
    setCourses(prev => {
      const exists = prev.some(c => c.id === course.id);
      return exists
        ? prev.map(c => c.id === course.id ? course : c)
        : [course, ...prev];
    });
    setCourseForm(null);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><GraduationCap size={24} /></div>
          <span>edu<span>flow</span></span>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X /></button>
        </div>

        <div className="profile-box">
          <div className="profile-avatar"><UserRound size={18} /></div>
          <div><strong>Alex Morgan</strong><span>Student Account</span></div>
          <MoreHorizontal size={19} />
        </div>

        <span className="nav-label">LEARNING</span>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => navigate(item.id)}>
                <Icon size={19} /><span>{item.label}</span>
                {item.id === "assignments" && <span className="nav-dot" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item"><Settings size={19} /><span>Settings</span></button>
          <button className="nav-item"><LogOut size={19} /><span>Sign out</span></button>
          <div className="sidebar-footer">© 2026 EduFlow<br />Learn. Grow. Achieve.</div>
        </div>
      </aside>

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}><Menu /></button>
            <div className="breadcrumb">Learning Platform <span>/</span> <strong>{pageTitles[active]}</strong></div>
          </div>
          <div className="topbar-right">
            <span className="date-label"><CalendarDays size={15} /> {new Date().toLocaleDateString()}</span>
            <button className="notification-btn"><Bell size={19} /><i /></button>
            <div className="header-avatar">AM</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-title">
            <div><h1>{pageTitles[active]}</h1><p>Welcome to your online learning environment.</p></div>
            {active === "instructor" && (
              <button className="btn btn-primary" onClick={() => setCourseForm({ course: null })}><Plus size={16} /> Create Course</button>
            )}
          </div>

          {active === "dashboard" && (
            <Dashboard
              courses={courses}
              assignments={assignments}
              students={students}
              onNavigate={navigate}
              onOpenCourse={setSelectedCourse}
            />
          )}

          {active === "catalog" && (
            <Catalog courses={courses} onOpen={setSelectedCourse} onEnroll={enroll} />
          )}

          {active === "learning" && (
            <>
              <div className="section-heading">
                <div><h2>My Enrolled Courses</h2><p>Track your progress and continue learning.</p></div>
              </div>
              <div className="course-grid">
                {courses.filter(c => c.enrolled).map(course => (
                  <CourseCard key={course.id} course={course} onOpen={setSelectedCourse} showProgress />
                ))}
                {!courses.some(c => c.enrolled) && <p className="empty">You haven't enrolled in a course yet.</p>}
              </div>
            </>
          )}

          {active === "assignments" && (
            <Assignments assignments={assignments} setAssignments={setAssignments} />
          )}

          {active === "instructor" && (
            <InstructorStudio
              courses={courses}
              setCourses={setCourses}
              onCreate={() => setCourseForm({ course: null })}
              onEdit={course => setCourseForm({ course })}
            />
          )}

          {active === "students" && <Students students={students} />}
          <footer className="footer"><span>© 2026 EduFlow Learning Platform</span><span>Made for lifelong learners</span></footer>
        </div>
      </main>

      {selectedCourse && (
        <CourseModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onToggleLesson={toggleLesson}
        />
      )}

      {courseForm && (
        <CourseForm
          course={courseForm.course}
          onClose={() => setCourseForm(null)}
          onSave={saveCourse}
        />
      )}
    </div>
  );
}
