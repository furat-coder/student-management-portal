function StudentData({ students }) {

  return (
    <section className="card">

      <h2>Student Data</h2>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Department</th>
            <th>CGPA</th>
            <th>Grade</th>
            <th>Attendance</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.department}</td>
              <td>{student.cgpa}</td>
              <td>{student.grade}</td>
              <td>{student.attendance}%</td>

            </tr>

          ))}

        </tbody>

      </table>

    </section>
  );
}

export default StudentData;