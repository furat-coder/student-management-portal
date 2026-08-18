function Dashboard({ students }) {
  const totalStudents = students.length;

  const averageCGPA =
    students.reduce(
      (total, student) => total + student.cgpa,
      0
    ) / students.length;

  return (
    <section className="card">
      <h2>Dashboard</h2>

      <div className="dashboard">

        <div>
          <h3>{totalStudents}</h3>
          <p>Total Students</p>
        </div>

        <div>
          <h3>{averageCGPA.toFixed(2)}</h3>
          <p>Average CGPA</p>
        </div>

      </div>
    </section>
  );
}

export default Dashboard;