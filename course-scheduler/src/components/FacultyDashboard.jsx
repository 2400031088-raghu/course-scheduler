import { useState } from "react";

const FacultyDashboard = ({ courses, setCourses }) => {
  const [newCourse, setNewCourse] = useState({
    name: "",
    faculty: "",
    days: "",
    time: "",
    credits: "",
    room: "",

  });

  const [search, setSearch] = useState("");

 const handleAdd = () => {
  if (!newCourse.name || !newCourse.days || !newCourse.time) {
    alert("Please fill all required fields");
    return;
  }

  const newDays = newCourse.days.split(",");

  // 🔥 CLASH CHECK
  const clash = courses.some((course) =>
    course.time === newCourse.time &&
    course.days.some((day) => newDays.includes(day))
  );

  if (clash) {
    alert("Time clash detected! Another course already exists at this slot.");
    return;
  }

  const course = {
    id: Date.now(),
    name: newCourse.name,
    faculty: newCourse.faculty,
    days: newDays,
    time: newCourse.time,
    credits: Number(newCourse.credits),
    room: newCourse.room,
  };

  setCourses([...courses, course]);

  setNewCourse({
    name: "",
    faculty: "",
    days: "",
    time: "",
    credits: "",
  });
};

  const handleDelete = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  const totalCredits = courses.reduce(
    (sum, c) => sum + Number(c.credits),
    0
  );

  const filteredCourses = courses.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Faculty Dashboard</h2>

      {/* STATS */}
      <div className="grid">
        <div className="course-card">
          <h3>Total Courses</h3>
          <p>{courses.length}</p>
        </div>

        <div className="course-card">
          <h3>Total Credits Offered</h3>
          <p>{totalCredits}</p>
        </div>
      </div>

      {/* ADD COURSE */}
      <div className="card" style={{ marginTop: "30px" }}>
        <h3>Add New Course</h3>

        <input
          placeholder="Course Name"
          value={newCourse.name}
          onChange={(e) =>
            setNewCourse({ ...newCourse, name: e.target.value })
          }
        />

        <input
          placeholder="Faculty Name"
          value={newCourse.faculty}
          onChange={(e) =>
            setNewCourse({ ...newCourse, faculty: e.target.value })
          }
        />

        <input
          placeholder="Days (Mon,Tue)"
          value={newCourse.days}
          onChange={(e) =>
            setNewCourse({ ...newCourse, days: e.target.value })
          }
        />

        <input
          placeholder="Time (10-11)"
          value={newCourse.time}
          onChange={(e) =>
            setNewCourse({ ...newCourse, time: e.target.value })
          }
        />

        <input
          placeholder="Credits"
          value={newCourse.credits}
          onChange={(e) =>
            setNewCourse({ ...newCourse, credits: e.target.value })
          }
        />
        <input
  placeholder="Classroom (e.g., C208)"
  value={newCourse.room}
  onChange={(e) =>
    setNewCourse({ ...newCourse, room: e.target.value })
  }
/>

        <button
          className="primary-btn"
          style={{ marginTop: "15px" }}
          onClick={handleAdd}
        >
          Add Course
        </button>
      </div>

      {/* SEARCH */}
      <div style={{ marginTop: "30px" }}>
        <input
          placeholder="Search course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* COURSE TABLE */}
      <div style={{ marginTop: "20px" }}>
        <table width="100%" border="1">
          <thead>
            <tr>
              <th>Course</th>
              <th>Faculty</th>
              <th>Days</th>
              <th>Time</th>
              <th>Credits</th>
               <th>Room</th>  
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredCourses.map((course) => (
              <tr key={course.id}>
                <td>{course.name}</td>
                <td>{course.faculty}</td>
                <td>{course.days.join(", ")}</td>
                <td>{course.time}</td>
                <td>{course.credits}</td>
                <td>{course.room}</td> 
                <td>
                  <button
                    className="secondary-btn"
                    onClick={() => handleDelete(course.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FacultyDashboard;
