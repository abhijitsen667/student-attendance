import { NavLink } from "react-router-dom";

function Navbar() {
  const links = [
    ["/", "Dashboard"],
    ["/students", "Students"],
    ["/attendance", "Attendance"],
    ["/reports", "Reports"],
    ["/subjects", "Subjects"],
  ];

  return (
    <header className="topbar">
      <div className="brand">
        Attend<span>Ease</span>
      </div>

      <nav>
        {links.map(([path, label]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
