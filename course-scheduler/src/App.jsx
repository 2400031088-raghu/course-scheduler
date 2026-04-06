import { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/Login";
import Register from "./components/Register";
import StudentDashboard from "./components/StudentDashboard";
import FacultyDashboard from "./components/FacultyDashboard";
import AdminForm from "./components/AdminForm";
import AdminView from "./components/AdminView";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );
  const [role, setRole] = useState(
    JSON.parse(localStorage.getItem("role"))
  );
  const [courses, setCourses] = useState(
    JSON.parse(localStorage.getItem("courses")) || [
      {
        id: 1,
        name: "Data Structures",
        faculty: "Dr. Sharma",
        days: ["Mon", "Wed"],
        time: "10-11",
        credits: 4,
      },
      {
        id: 2,
        name: "Operating Systems",
        faculty: "Dr. Reddy",
        days: ["Tue", "Thu"],
        time: "10-11",
        credits: 3,
      },
    ]
  );

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("role", JSON.stringify(role));
  }, [user, role]);

  const handleLogin = (email, userRole) => {
    setUser(email);
    setRole(userRole);
    setPage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setRole(null);
    localStorage.clear();
    setPage("login");
  };

return (
  <>
    {user ? (
      <>
        {/* ===== NAVBAR ===== */}
        <div className="navbar">
          <h2>Course Scheduler</h2>

          <div className="nav-links">
            <button
              className={page === "dashboard" ? "active-btn" : ""}
              onClick={() => setPage("dashboard")}
            >
              Dashboard
            </button>

            {role === "Student" && (
              <button
                className={page === "courses" ? "active-btn" : ""}
                onClick={() => setPage("courses")}
              >
                My Courses
              </button>
            )}

            {role === "Faculty" && (
              <button
                className={page === "manage" ? "active-btn" : ""}
                onClick={() => setPage("manage")}
              >
                Manage Courses
              </button>
            )}

            <button onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        {/* ===== PAGE CONTENT ===== */}
        {role === "Student" && page === "dashboard" && (
          <StudentDashboard courses={courses} />
        )}

        {role === "Faculty" && page === "manage" && (
          <FacultyDashboard
            courses={courses}
            setCourses={setCourses}
          />
        )}
      </>
    ) : (
      <>
        {page === "login" && (
          <Login onLogin={handleLogin} />
        )}
        {page === "register" && (
          <Register onSwitch={() => setPage("login")} />
        )}
      </>
    )}
  </>
);
}

export default App;