import StatCard from "../components/StatCard";

function Dashboard({ students, tasks }) {
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  return (
    <div>
      <div className="page-heading">
        <div>
          <h2>Dashboard</h2>
          <p>Overview of your student portal.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={students.length}
          icon="👨‍🎓"
          description={`${activeStudents} active students`}
        />

        <StatCard
          title="Total Tasks"
          value={tasks.length}
          icon="📋"
          description="All your tasks"
        />

        <StatCard
          title="Completed Tasks"
          value={completedTasks}
          icon="✅"
          description="Tasks completed"
        />

        <StatCard
          title="Pending Tasks"
          value={pendingTasks}
          icon="⏳"
          description="Tasks remaining"
        />
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>About This Project</h3>

          <p>
            The Student Management Portal is a beginner-friendly
            frontend application built with React and JavaScript.
          </p>

          <p>
            It combines student management, profile information,
            task management, registration, and dashboard statistics
            in one application.
          </p>
        </div>

        <div className="dashboard-card">
          <h3>Technologies</h3>

          <div className="technology-list">
            <span>React</span>
            <span>JavaScript</span>
            <span>HTML / JSX</span>
            <span>CSS</span>
            <span>Local Storage</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;