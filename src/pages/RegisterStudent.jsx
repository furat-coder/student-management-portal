import { useState } from "react";

function RegisterStudent({ onAddStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    studentId: "",
    email: "",
    age: "",
    course: "",
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.name ||
      !formData.studentId ||
      !formData.email ||
      !formData.age ||
      !formData.course
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (!formData.email.includes("@")) {
      setMessage("Please enter a valid email.");
      return;
    }

    onAddStudent({
      ...formData,
      status: "Active",
    });

    setFormData({
      name: "",
      studentId: "",
      email: "",
      age: "",
      course: "",
    });

    setMessage("Student registered successfully!");
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h2>Register Student</h2>
          <p>Add a new student to the directory.</p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Student ID</label>

              <input
                type="text"
                name="studentId"
                placeholder="Example: ST004"
                value={formData.studentId}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                placeholder="student@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Age</label>

              <input
                type="number"
                name="age"
                placeholder="Enter age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label>Course</label>

              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
              >
                <option value="">Select a course</option>
                <option value="Frontend Development">
                  Frontend Development
                </option>
                <option value="JavaScript">
                  JavaScript
                </option>
                <option value="UI/UX Design">
                  UI/UX Design
                </option>
                <option value="React Development">
                  React Development
                </option>
              </select>
            </div>
          </div>

          {message && (
            <div
              className={`form-message ${
                message.includes("successfully")
                  ? "success"
                  : "error"
              }`}
            >
              {message}
            </div>
          )}

          <button type="submit" className="primary-button">
            Register Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterStudent;