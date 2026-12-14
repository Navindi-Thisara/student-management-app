
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Users,
  SlidersHorizontal,
} from "lucide-react";
import type {
  Student,
  StudentFormData,
} from "../types/Student";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

interface StudentsProps {
  students: Student[];
  onAdd: (data: StudentFormData) => void;
  onUpdate: (id: string, data: StudentFormData) => void;
  onDelete: (id: string) => void;
}

const Students = ({
  students,
  onAdd,
  onUpdate,
  onDelete,
}: StudentsProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] =
    useState<Student | null>(null);

  const courses = [
    "All",
    ...Array.from(new Set(students.map((s) => s.course))),
  ];

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        student.fullName.toLowerCase().includes(search) ||
        student.studentId.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search);

      const matchesCourse =
        selectedCourse === "All" ||
        student.course === selectedCourse;

      return matchesSearch && matchesCourse;
    });
  }, [students, searchTerm, selectedCourse]);

  const openAddForm = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  const openEditForm = (student: Student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingStudent(null);
  };

  const handleFormSubmit = (data: StudentFormData) => {
    if (editingStudent) {
      onUpdate(editingStudent.id, data);
    } else {
      onAdd(data);
    }

    closeForm();
  };

  const handleDelete = (student: Student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.fullName}?`
    );

    if (confirmed) {
      onDelete(student.id);
    }
  };

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h2>Student Management</h2>
          <p>Manage and organize all registered students.</p>
        </div>

        <button className="btn-primary" onClick={openAddForm}>
          <Plus size={18} />
          Add Student
        </button>
      </div>

      <div className="management-summary">
        <div className="summary-icon">
          <Users size={22} />
        </div>
        <div>
          <span>Total Registered Students</span>
          <h3>{students.length}</h3>
        </div>
      </div>

      <div className="content-card">
        <div className="table-toolbar">
          <div>
            <h3>Student Directory</h3>
            <p>View and manage student information.</p>
          </div>

          <div className="toolbar-controls">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-box">
              <SlidersHorizontal size={17} />
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
              >
                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course === "All" ? "All Courses" : course}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <StudentTable
          students={filteredStudents}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />

        <div className="table-footer">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>

      {isFormOpen && (
        <StudentForm
          initialStudent={editingStudent}
          students={students}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
        />
      )}
    </div>
  );
};

export default Students;
