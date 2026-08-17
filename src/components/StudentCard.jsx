function StudentCard({ student, onDelete }) {
  return (
    <div className="student-card">
      <div className="student-card-top">
        <div className="student-avatar">
          {student.name.charAt(0)}
        </div>

        <span
          className={`status ${
            student.status === "Active" ? "active-status" : "inactive-status"
          }`}
        >
          {student.status}
        </span>
      </div>

      <h3>{student.name}</h3>

      <p className="student-course">{student.course}</p>

      <div className="student-details">
        <p>
          <strong>ID:</strong> {student.studentId}
        </p>

        <p>
          <strong>Email:</strong> {student.email}
        </p>

        <p>
          <strong>Age:</strong> {student.age}
        </p>
      </div>

      <button
        className="delete-button"
        onClick={() => onDelete(student.id)}
      >
        Delete Student
      </button>
    </div>
  );
}

export default StudentCard;