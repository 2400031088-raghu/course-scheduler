import { useState, useMemo } from "react";

const StudentDashboard = ({ courses }) => {

  // ✅ Fixed time mapping
  const timeMap = {
    "9-10": "09:00 AM - 09:50 AM",
    "10-11": "10:00 AM - 10:50 AM",
    "11-12": "11:00 AM - 11:50 AM",
    "12-1": "12:00 PM - 12:50 PM",
    "2-3": "02:00 PM - 02:50 PM",
    "3-4": "03:00 PM - 03:50 PM",
  };

  // ✅ Registered Courses
  const [registered, setRegistered] = useState(
    JSON.parse(localStorage.getItem("registeredCourses")) || []
  );

  // ✅ Modal state (MUST be inside component)
  const [selectedCourse, setSelectedCourse] = useState(null);

  const saveToStorage = (data) => {
    localStorage.setItem("registeredCourses", JSON.stringify(data));
  };

  // 📊 Stats
  const totalCredits = useMemo(() => {
    return registered.reduce((sum, c) => sum + Number(c.credits || 0), 0);
  }, [registered]);

  // ✅ Register Course with clash detection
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

  // ❌ Remove Course
  const removeCourse = (id) => {
    const updated = registered.filter((c) => c.id !== id);
    setRegistered(updated);
    saveToStorage(updated);
  };

  return (
    <div className="container">
      <h2>Student Dashboard</h2>

      {/* ===== STATS ===== */}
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
                <p><strong>Room:</strong> {course.room}</p>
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

      {/* ===== TIMETABLE ===== */}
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
                        <div
                          className="timetable-cell clickable"
                          onClick={() => setSelectedCourse(course)}
                        >
                          <strong>{course.name}</strong>
                          <br />
                          {course.faculty}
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

      {/* ===== MODAL ===== */}
      {selectedCourse && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>{selectedCourse.name}</h3>

            <p><strong>Faculty:</strong> {selectedCourse.faculty}</p>
            <p><strong>Time:</strong> {timeMap[selectedCourse.time]}</p>
            <p><strong>Classroom:</strong> {selectedCourse.room}</p>
            <p><strong>Credits:</strong> {selectedCourse.credits}</p>

            <button
              className="primary-btn"
              onClick={() => setSelectedCourse(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;