import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux"; // Redux hooks
import { logoutUser } from "../features/dashboard/DashboardSlice"; // Logout action
import { Menu, X } from "lucide-react"; // Icons for mobile menu

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.userState.user); // Get user from Redux

  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "winter");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "winter" ? "sunset" : "winter"));
  };

  const handleLogout = () => {
    navigate("/");
    dispatch(logoutUser());
    localStorage.removeItem("user");
  };

  // Data array for primary navigation links
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Analysis List", path: "/analysis-list" },
    { name: "Community", path: "/community" },
    { name: "Health news", path: "/news" },
    { name: "Chat-bot", path: "/chatbot" },
  ];

  // Data array for profile dropdown links (only when user exists)
  const profileLinks = [
    { name: "Profile", path: "/profile" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Logout", action: handleLogout },
  ];

  const img = user
    ? `http://localhost:5000/api/image/${user.profilePhoto}`
    : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQDKWUgyPYinvZYb-8lbLAsCPp4j_toM09lQ&s";

  return (
    <nav className="bg-base-100 shadow-md px-6 py-3 w-full fixed top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold text-primary">
          MediScan AI
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.path}
              className="btn btn-ghost text-lg"
            >
              {link.name}
            </NavLink>
          ))}
          {user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  <img src={img} alt="Profile" />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box shadow mt-3 w-52 p-2"
              >
                {profileLinks.map((link, index) => (
                  <li key={index}>
                    {link.action ? (
                      <button onClick={link.action}>{link.name}</button>
                    ) : (
                      <NavLink to={link.path}>{link.name}</NavLink>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <NavLink to="/login" className="btn btn-primary">
              Login
            </NavLink>
          )}
          {/* Theme Toggle */}
          <label className="swap swap-rotate cursor-pointer">
            <input
              type="checkbox"
              onChange={toggleTheme}
              checked={theme === "sunset"}
            />
            <svg
              className="swap-on w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 4.5V2a1 1 0 0 1 2 0v2.5a1 1 0 0 1-2 0zM4.5 12H2a1 1 0 0 1 0-2h2.5a1 1 0 0 1 0 2zm19 0h-2.5a1 1 0 0 1 0-2H23a1 1 0 0 1 0 2zm-5.1 7.8l1.8 1.8a1 1 0 0 1-1.4 1.4l-1.8-1.8a1 1 0 0 1 1.4-1.4zM6.3 6.3a1 1 0 0 1 0-1.4L8.1 3.1a1 1 0 1 1 1.4 1.4L7.7 6.3a1 1 0 0 1-1.4 0zm11.4 11.4a1 1 0 0 1-1.4 0l-1.8-1.8a1 1 0 1 1 1.4-1.4l1.8 1.8a1 1 0 0 1 0 1.4zM4.5 19.5a1 1 0 0 1 0-1.4l1.8-1.8a1 1 0 0 1 1.4 1.4l-1.8 1.8a1 1 0 0 1-1.4 0zM12 22a1 1 0 0 1-1-1v-2.5a1 1 0 0 1 2 0V21a1 1 0 0 1-1 1z" />
            </svg>
            <svg
              className="swap-off w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Z" />
            </svg>
          </label>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-base-100 shadow-md absolute w-full left-0 top-14">
          <div className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link, index) => (
              <NavLink
                key={index}
                to={link.path}
                className="btn btn-ghost text-lg w-full"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
            {user ? (
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-10 rounded-full">
                    <img
                      src={
                        user.profilePhoto ||
                        "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                      }
                      alt="Profile"
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-100 rounded-box shadow mt-3 w-52 p-2"
                >
                  {profileLinks.map((link, index) => (
                    <li key={index}>
                      {link.action ? (
                        <button
                          onClick={() => {
                            setMenuOpen(false);
                            link.action();
                          }}
                        >
                          {link.name}
                        </button>
                      ) : (
                        <NavLink
                          to={link.path}
                          onClick={() => setMenuOpen(false)}
                        >
                          {link.name}
                        </NavLink>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <NavLink
                to="/login"
                className="btn btn-primary w-full"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </NavLink>
            )}
            <label className="swap swap-rotate cursor-pointer">
              <input
                type="checkbox"
                onChange={toggleTheme}
                checked={theme === "sunset"}
              />
              <svg
                className="swap-on fill-current w-6 h-6"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17Z..." />
              </svg>
              <svg
                className="swap-off fill-current w-6 h-6"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15..." />
              </svg>
            </label>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
