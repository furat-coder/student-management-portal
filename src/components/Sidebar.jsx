function Sidebar({ currentPage, onNavigate }) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "profile", label: "My Profile", icon: "👤" },
    { id: "students", label: "Students", icon: "👨‍🎓" },
    { id: "tasks", label: "Tasks", icon: "✅" },
    { id: "register", label: "Register Student", icon: "📝" },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">🎓</div>

        <div>
          <h2>Student Portal</h2>
          <span>Management System</span>
        </div>
      </div>

      <nav className="navigation">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${
              currentPage === item.id ? "active" : ""
            }`}
            onClick={() => onNavigate(item.id)}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>Frontend Project</p>
        <small>React + JavaScript</small>
      </div>
    </aside>
  );
}

export default Sidebar;