import { useState } from "react";

import Header from "./components/Header";
import Profile from "./components/Profile";
import Dashboard from "./components/Dashboard";
import StudentDirectory from "./components/StudentDirectory";
import StudentRegistration from "./components/StudentRegistration";
import TaskManager from "./components/TaskManager";
import StudentData from "./components/StudentData";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
    
  const [students, setStudents] = useState([
 {
      id: 1,
      name: "Sara",
      age: 19,
      department: "Computer Science",
      grade: "A",
      cgpa: 3.8,
      attendance: 95
    },

    {
      id: 2,
      name: "Mia",
      age: 20,
      department: "Software Engineering",
      grade: "A+",
      cgpa: 3.9,
      attendance: 92
    }
  ]);


  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Complete React lesson",
      completed: true
    },

    {
      id: 2,
      title: "Build Student Portal",
      completed: false
    }
  ]);


  function addStudent(newStudent) {

    const student = {
      ...newStudent,
      id: students.length + 1
    };

    setStudents([
      ...students,
      student
    ]);
  }


  function addTask(taskTitle) {

    const newTask = {
      id: tasks.length + 1,
      title: taskTitle,
      completed: false
    };

    setTasks([
      ...tasks,
      newTask
    ]);
  }


  function toggleTask(id) {

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed
            }
          : task
      )
    );
  }


  return (
    <div className={darkMode ? "app dark" : "app"}>

      <Header />

      <main>

       <button
      className="theme-button"
      onClick={() => setDarkMode(!darkMode)}
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
        <Profile />

        <Dashboard
          students={students}
        />

        <StudentDirectory
          students={students}
        />

        <StudentRegistration
          addStudent={addStudent}
        />

        <TaskManager
          tasks={tasks}
          addTask={addTask}
          toggleTask={toggleTask}
        />

        <StudentData
          students={students}
        />

      </main>

    </div>
  );
}

export default App;