
const CourseGrid = () => {
  const courses = [
    {
      id: 1,
      title: "Data Structures",
      instructor: "Dr. Sharma",
      credits: 4,
    },
    {
      id: 2,
      title: "Operating Systems",
      instructor: "Prof. Rao",
      credits: 3,
    },
    {
      id: 3,
      title: "Computer Networks",
      instructor: "Dr. Khan",
      credits: 3,
    },
    {
      id: 4,
      title: "Database Management",
      instructor: "Prof. Mehta",
      credits: 4,
    },
  ];

  return (
    <div className="container">
      <div className="card">
        <h2>Available Courses</h2>
      </div>

      <div className="grid">
        {courses.map((course) => (
          <div className="course-card" key={course.id}>
            <h3>{course.title}</h3>
            <p><strong>Instructor:</strong> {course.instructor}</p>
            <p><strong>Credits:</strong> {course.credits}</p>
            <button className="secondary-btn">Enroll</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseGrid;