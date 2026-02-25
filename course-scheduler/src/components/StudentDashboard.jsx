import { useState, useMemo } from "react";

const StudentDashboard = ({ courses }) => {
  const [registered, setRegistered] = useState(
    JSON.parse(localStorage.getItem("registeredCourses")) || []
  );

  const saveToStorage = (data) => {
    localStorage.setItem("registeredCourses", JSON.stringify(data));
  };

  // 📊 Stats
  const totalCredits = useMemo(() => {
    return registered.reduce((sum, c) => sum + Number(c.credits || 0), 0);
  }, [registered]);

  // ✅ Register Course
  const addCourse = (course) => {
    const clash = registered.some(
      (regCourse) =>
        regCourse.time === course.time &&
        regCourse.days.some((day) => course.days.includes(day))
    );

    if (clash) {
      alert("Time clash detected!");
      return;
    }

    if (!registered.find((c) => c.id === course.id)) {
      const updated = [...registered, course];
      setRegistered(updated);
      saveToStorage(updated);
    }
  };

  // ❌ Remove
  const removeCourse = (id) => {
    const updated = registered.filter((c) => c.id !== id);
    setRegistered(updated);
    saveToStorage(updated);
  };

  return (
    <div className="container">
      <h2>Student Dashboard</h2>

      {/* ===== STATS SECTION ===== */}
      <div className="grid">
        <div className="course-card">
          <h3>Total Courses</h3>
          <p>{registered.length}</p>
        </div>

        <div className="course-card">
          <h3>Total Credits</h3>
          <p>{totalCredits}</p>
        </div>
      </div>

      {/* ===== AVAILABLE COURSES ===== */}
      <h3 style={{ marginTop: "30px" }}>Available Courses</h3>
      <div className="grid">
        {courses.map((course) => {
          const alreadyRegistered = registered.find(
            (c) => c.id === course.id
          );

          return (
            <div className="advanced-course-card" key={course.id}>
              <div className="course-header">
                {course.name}
              </div>

              <div className="course-body">
                <p><strong>Faculty:</strong> {course.faculty}</p>
                <p><strong>Days:</strong> {course.days.join(", ")}</p>
                <p><strong>Time:</strong> {course.time}</p>
                <p><strong>Credits:</strong> {course.credits}</p>

                <button
                  disabled={alreadyRegistered}
                  onClick={() => addCourse(course)}
                  className="primary-btn"
                  style={{ marginTop: "10px" }}
                >
                  {alreadyRegistered ? "Registered" : "Register"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ===== WEEKLY TIMETABLE ===== */}
      <h3 style={{ marginTop: "40px" }}>Weekly Timetable</h3>

      <div className="timetable-wrapper">
        <table className="timetable">
          <thead>
            <tr>
              <th>Time</th>
              <th>Mon</th>
              <th>Tue</th>
              <th>Wed</th>
              <th>Thu</th>
              <th>Fri</th>
            </tr>
          </thead>
          <tbody>
            {["9-10", "10-11", "11-12", "12-1", "2-3", "3-4"].map((time) => (
              <tr key={time}>
                <td>{time}</td>
                {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => {
                  const course = registered.find(
                    (c) =>
                      c.time === time &&
                      c.days.includes(day)
                  );

                  return (
                    <td key={day}>
                      {course ? (
                        <div className="timetable-cell">
                          <strong>{course.name}</strong>
                          <br />
                          {course.faculty}
                          <br />
                          <button
                            className="mini-remove-btn"
                            onClick={() => removeCourse(course.id)}
                          >
                            ✖
                          </button>
                        </div>
                      ) : ""}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentDashboard;