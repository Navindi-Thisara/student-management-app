import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import type {
  Student,
  StudentFormData,
} from "./types/Student";
import "./App.css";

const STORAGE_KEY = "edumanage_students";

const App = () => {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const savedStudents = localStorage.getItem(STORAGE_KEY);

      if (savedStudents) {
        const parsed = JSON.parse(savedStudents);

        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (error) {
      console.error("Unable to load student records:", error);
    }

    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch (error) {
      console.error("Unable to save student records:", error);
      window.alert("Unable to save data in browser storage.");
    }
  }, [students]);

  const addStudent = (data: StudentFormData) => {
    const newStudent: Student = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    setStudents((prev) => [newStudent, ...prev]);
  };

  const updateStudent = (
    id: string,
    data: StudentFormData
  ) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? { ...student, ...data }
          : student
      )
    );
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );
  };

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="main-content">
        <Header
          activePage={activePage}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {activePage === "Dashboard" ? (
          <Dashboard
            students={students}
            onNavigate={setActivePage}
          />
        ) : (
          <Students
            students={students}
            onAdd={addStudent}
            onUpdate={updateStudent}
            onDelete={deleteStudent}
          />
        )}

        <footer className="app-footer">
          <p>
            © {new Date().getFullYear()} EduManage.
            Student Management System.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
