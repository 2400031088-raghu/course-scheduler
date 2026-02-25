import React, { useState } from 'react';

const AdminForm = ({ onAddCourse }) => {
  const [formData, setFormData] = useState({
    name: '', instructor: '', time: '', days: '', start: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.time) return;
    
    // Format days into an array for conflict logic
    const courseData = {
      ...formData,
      id: Date.now(),
      days: formData.days.split(','),
      start: parseFloat(formData.start)
    };
    
    onAddCourse(courseData);
    setFormData({ name: '', instructor: '', time: '', days: '', start: '' });
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3>Add New Course (Admin)</h3>
      <input placeholder="Course Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
      <input placeholder="Instructor" value={formData.instructor} onChange={e => setFormData({...formData, instructor: e.target.value})} />
      <input placeholder="Time (e.g. MWF 9:00)" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
      <input placeholder="Days (M,W,F)" value={formData.days} onChange={e => setFormData({...formData, days: e.target.value})} />
      <input type="number" placeholder="Start Hour (e.g. 9.5)" value={formData.start} onChange={e => setFormData({...formData, start: e.target.value})} />
      <button type="submit">Publish Course</button>
    </form>
  );
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  padding: '20px',
  backgroundColor: '#f9f9f9',
  borderRadius: '10px',
  marginBottom: '20px'
};

export default AdminForm;