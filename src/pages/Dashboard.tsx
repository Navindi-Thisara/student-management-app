
import {
  Users,
  GraduationCap,
  UserCheck,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import type { Student } from "../types/Student";
import StatCard from "../components/StatCard";

interface DashboardProps {
  students: Student[];
  onNavigate: (page: string) => void;
}

const Dashboard = ({
  students,
  onNavigate,
}: DashboardProps) => {
  const maleCount = students.filter(
    (student) => student.gender === "Male"
  ).length;

  const femaleCount = students.filter(
    (student) => student.gender === "Female"
  ).length;

  const courseCount = new Set(
    students.map((student) => student.course)
  ).size;

  const recentStudents = [...students]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  return (
    <div className="page-content">
      <div className="welcome-section">
        <div>
          <h2>Welcome to EduManage!</h2>
          <p>Here's an overview of your student management system.</p>
        </div>

        <button
          className="btn-primary"
          onClick={() => onNavigate("Students")}
        >
          <Users size={18} />
          Manage Students
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={students.length}
          description="Registered students"
          icon={Users}
          color="blue"
        />

        <StatCard
          title="Male Students"
          value={maleCount}
          description="Male registrations"
          icon={UserCheck}
          color="purple"
        />

        <StatCard
          title="Female Students"
          value={femaleCount}
          description="Female registrations"
          icon={GraduationCap}
          color="pink"
        />

        <StatCard
          title="Active Courses"
          value={courseCount}
          description="Courses represented"
          icon={BookOpen}
          color="orange"
        />
      </div>

      <div className="content-card recent-card">
        <div className="table-toolbar">
          <div>
            <h3>Recently Registered Students</h3>
            <p>The latest student registrations.</p>
          </div>

          <button
            className="view-all-button"
            onClick={() => onNavigate("Students")}
          >
            View All <ArrowRight size={16} />
          </button>
        </div>

        {recentStudents.length === 0 ? (
          <div className="empty-state">
            <Users size={35} />
            <h3>No registrations yet</h3>
            <p>Register your first student to get started.</p>
            <button
              className="btn-primary"
              onClick={() => onNavigate("Students")}
            >
              Register Student
            </button>
          </div>
        ) : (
          <div className="recent-list">
            {recentStudents.map((student) => (
              <div className="recent-student" key={student.id}>
                <div className="student-profile">
                  <div className="student-avatar">
                    {student.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <strong>{student.fullName}</strong>
                    <span>{student.studentId}</span>
                  </div>
                </div>

                <span className="recent-course">
                  {student.course}
                </span>

                <span className="recent-date">
                  {new Date(student.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
