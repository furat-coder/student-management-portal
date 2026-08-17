import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Students from "./pages/Students";
import Tasks from "./pages/Tasks";
import RegisterStudent from "./pages/RegisterStudent";

import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  // Dark mode
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  // Save theme and apply it to the whole page
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);

    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  function toggleDarkMode() {
    setDarkMode((currentMode) => !currentMode);
  }

  // Students
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Furat Yusuf",
      studentId: "ST001",
      email: "furat@example.com",
      age: 20,
      course: "Frontend Development",
      status: "Active",
    },
    {
      id: 2,
      name: "Sara Ahmed",
      studentId: "ST002",
      email: "sara@example.com",
      age: 21,
      course: "UI/UX Design",
      status: "Active",
    },
    {
      id: 3,
      name: "John Smith",
      studentId: "ST003",
      email: "john@example.com",
      age: 22,
      course: "JavaScript",
      status: "Inactive",
    },
  ]);

  function addStudent(student) {
    setStudents((oldStudents) => [
      ...oldStudents,
      {
        ...student,
        id: Date.now(),
      },
    ]);

    setCurrentPage("students");
  }

  function deleteStudent(id) {
    setStudents((oldStudents) =>
      oldStudents.filter((student) => student.id !== id)
    );
  }

  // Tasks
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn JavaScript",
      completed: true,
    },
    {
      id: 2,
      title: "Practice React",
      completed: false,
    },
    {
      id: 3,
      title: "Complete Student Portal",
      completed: false,
    },
  ]);

  function addTask(title) {
    setTasks((oldTasks) => [
      ...oldTasks,
      {
        id: Date.now(),
        title: title,
        completed: false,
      },
    ]);
  }

  function toggleTask(id) {
    setTasks((oldTasks) =>
      oldTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((oldTasks) =>
      oldTasks.filter((task) => task.id !== id)
    );
  }

  // Pages
  function renderPage() {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard students={students} tasks={tasks} />;

      case "profile":
        return <Profile />;

      case "students":
        return (
          <Students
            students={students}
            onDeleteStudent={deleteStudent}
          />
        );

      case "tasks":
        return (
          <Tasks
            tasks={tasks}
            onAddTask={addTask}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
          />
        );

      case "register":
        return <RegisterStudent onAddStudent={addStudent} />;

      default:
        return <Dashboard students={students} tasks={tasks} />;
    }
  }

  return (
    <div className="app">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      <div className="main-area">
        <Header
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />

        <main className="content">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;