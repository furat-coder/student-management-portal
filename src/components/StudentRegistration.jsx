import { useState } from "react";

function StudentRegistration({ addStudent }) {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");
  const [grade, setGrade] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [attendance, setAttendance] = useState("");

  function handleSubmit(event) {

    event.preventDefault();

    if (
      name === "" ||
      age === "" ||
      department === "" ||
      grade === "" ||
      cgpa === "" ||
      attendance === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const student = {
      name,
      age: Number(age),
      department,
      grade,
      cgpa: Number(cgpa),
      attendance: Number(attendance)
    };

    addStudent(student);

    setName("");
    setAge("");
    setDepartment("");
    setGrade("");
    setCgpa("");
    setAttendance("");
  }

  return (
    <section className="card">

      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <select
  value={department}
  onChange={(e) => setDepartment(e.target.value)}
>
  <option value="">Select Department</option>
  <option value="Computer Science">
    Computer Science
  </option>
  <option value="Software Engineering">
    Software Engineering
  </option>
  <option value="Information Technology">
    Information Technology
  </option>
  <option value="Cyber Security">
    Cyber Security
  </option>
  <option value="Information Systems">
    Information Systems
  </option>
</select>
        <input
          type="text"
          placeholder="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />

        <input
          type="number"
          step="0.1"
          placeholder="CGPA"
          value={cgpa}
          onChange={(e) => setCgpa(e.target.value)}
        />

        <input
          type="number"
          placeholder="Attendance %"
          value={attendance}
          onChange={(e) => setAttendance(e.target.value)}
        />

        <button type="submit">
          Register Student
        </button>

      </form>

    </section>
  );
}

export default StudentRegistration;