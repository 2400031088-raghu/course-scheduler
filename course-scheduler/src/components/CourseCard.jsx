import React from 'react';

const CourseCard = ({ course, actionText, onAction, color = "#eee" }) => {
  return (
    <div style={{ ...cardStyle, borderLeft: `5px solid ${color}` }}>
      <div>
        <h4 style={{ margin: '0 0 5px 0' }}>{course.name}</h4>
        <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>
          {course.instructor} | <strong>{course.time}</strong>
        </p>
      </div>
      <button 
        onClick={() => onAction(course)}
        style={buttonStyle(actionText === 'Drop' ? '#ff4d4d' : '#007bff')}
      >
        {actionText}
      </button>
    </div>
  );
};

const cardStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '15px',
  marginBottom: '10px',
  backgroundColor: '#fff',
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
};

const buttonStyle = (bg) => ({
  backgroundColor: bg,
  color: 'white',
  border: 'none',
  padding: '8px 12px',
  borderRadius: '4px',
  cursor: 'pointer'
});

export default CourseCard;