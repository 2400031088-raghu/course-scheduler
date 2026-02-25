import { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/Login";
import Register from "./components/Register";
import StudentDashboard from "./components/StudentDashboard";
import FacultyDashboard from "./components/FacultyDashboard";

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
      <div className="navbar">
        <h2>Course Scheduler</h2>

        <div className="nav-links">
          {!user && (
            <>
              <button onClick={() => setPage("login")}>Login</button>
              <button onClick={() => setPage("register")}>
                Register
              </button>
            </>
          )}

          {user && (
            <button onClick={handleLogout}>Logout</button>
          )}
        </div>
      </div>

      {page === "login" && (
        <Login onLogin={handleLogin} />
      )}
      {page === "register" && (
        <Register onSwitch={() => setPage("login")} />
      )}
      {page === "dashboard" &&
        role === "Student" && (
          <StudentDashboard courses={courses} />
        )}
      {page === "dashboard" &&
        role === "Faculty" && (
          <FacultyDashboard
            courses={courses}
            setCourses={setCourses}
          />
        )}
    </>
  );
}

export default App;