function Header({ darkMode, onToggleDarkMode }) {
  return (
    <header className="header">
      <div>
        <p className="header-small">Welcome back 👋</p>
        <h1>Student Management Portal</h1>
      </div>

      <div className="header-actions">
        <button
          className="theme-button"
          onClick={onToggleDarkMode}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        <div className="user-badge">
          <div className="avatar">FY</div>

          <div>
            <strong>Furat Yusuf</strong>
            <span>Student</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;