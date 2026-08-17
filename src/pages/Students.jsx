import { useState } from "react";
import StudentCard from "../components/StudentCard";

function Students({ students, onDeleteStudent }) {
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.course.toLowerCase().includes(searchText) ||
      student.studentId.toLowerCase().includes(searchText)
    );
  });

  return (
    <div>
      <div className="page-heading">
        <div>
          <h2>Student Directory</h2>
          <p>View and manage students.</p>
        </div>

        <span className="student-count">
          {students.length} Students
        </span>
      </div>

      <div className="search-box">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search by name, course, or student ID..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="students-grid">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={onDeleteStudent}
            />
          ))
        ) : (
          <div className="empty-state">
            <h3>No students found</h3>
            <p>Try searching for another student.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Students;