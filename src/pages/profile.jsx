function Profile() {
  return (
    <div>
      <div className="page-heading">
        <div>
          <h2>My Profile</h2>
          <p>View your student information.</p>
        </div>
      </div>

      <div className="profile-card">
        <div className="large-avatar">FY</div>

        <div className="profile-info">
          <h2>Furat Yusuf</h2>
          <p className="profile-role">Frontend Development Student</p>

          <div className="profile-details">
            <div>
              <span>Student ID</span>
              <strong>ST001</strong>
            </div>

            <div>
              <span>Email</span>
              <strong>furat@example.com</strong>
            </div>

            <div>
              <span>Course</span>
              <strong>Frontend Development</strong>
            </div>

            <div>
              <span>Age</span>
              <strong>20</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-card about-card">
        <h3>About Me</h3>

        <p>
          I am learning frontend development and currently
          improving my skills in HTML, CSS, JavaScript, and React.
        </p>
      </div>
    </div>
  );
}

export default Profile;