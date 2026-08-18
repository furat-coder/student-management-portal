function StudentDirectory({ students }) {
  return (
    <section className="card">

      <h2>Student Directory</h2>

      <div className="student-list">

        {students.map((student) => (

          <div
            className="student-card"
            key={student.id}
          >

            <h3>{student.name}</h3>

            <p>Age: {student.age}</p>

            <p>
              Department: {student.department}
            </p>

            <p>
              Grade: {student.grade}
            </p>

            <p>
              CGPA: {student.cgpa}
            </p>

            <p>
              Attendance: {student.attendance}%
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default StudentDirectory;