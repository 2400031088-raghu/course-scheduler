import React from 'react';

const StudentView = ({ courses, mySchedule, searchTerm, setSearchTerm, onEnroll }) => {
  return (
    <div className="view-content">
      <div style={{ padding: '0 40px' }}>
        <h1 style={{ color: '#002d5b' }}>Student Dashboard</h1>
        <p>Welcome, explore courses and see where you are eligible.</p>
        
        <div className="glass-card">
          <h3>My Profile Snapshot</h3>
          <input 
            className="search-bar"
            style={{ width: '100%', padding: '12px', borderRadius: '5px', border: 'none' }}
            placeholder="Search by course name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Left Side: Catalog */}
        <div className="glass-card">
          <h3 style={{ marginTop: 0 }}>Open Course Roles</h3>
          <div className="white-table-bg">
            <table>
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Instructor</th>
                  <th>Credits</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c.id}>
                    <td><strong>{c.name}</strong></td>
                    <td>{c.instructor}</td>
                    <td>{c.credits}</td>
                    <td><button className="enroll-btn" onClick={() => onEnroll(c)}>Enroll</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Schedule Tracking */}
        <div className="glass-card">
          <h3 style={{ marginTop: 0 }}>My Registered Courses</h3>
          <div className="white-table-bg">
            {mySchedule.length === 0 ? (
              <div style={{ backgroundColor: '#76b852', color: 'white', padding: '10px', borderRadius: '5px' }}>
                No applications yet.
              </div>
            ) : (
              mySchedule.map(s => (
                <div key={s.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
                  <strong>{s.name}</strong> <span style={{ float: 'right', color: '#76b852' }}>● Enrolled</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentView;