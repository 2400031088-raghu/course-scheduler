import React, { useState } from 'react';

const AdminView = ({ courses, onAdd }) => {
  const [form, setForm] = useState({ name: '', instructor: '', credits: '', time: '' });

  return (
    <div className="dashboard-grid">
      <div className="glass-card">
        <h3>Add New Course</h3>
        <div className="admin-form">
          <label>Course Name</label>
          <input onChange={e => setForm({...form, name: e.target.value})} />
          <label>Instructor</label>
          <input onChange={e => setForm({...form, instructor: e.target.value})} />
          <label>Credits</label>
          <input onChange={e => setForm({...form, credits: e.target.value})} />
          <button className="create-btn" onClick={() => onAdd(form)}>Create Course</button>
        </div>
      </div>
    </div>
  );
};

export default AdminView;