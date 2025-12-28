import React from 'react';

function WorkoutCard({ exercise }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', marginBottom: '10px' }}>
      <h3>{exercise.name}</h3>
      <p>Reps: {exercise.reps}</p>
      <p>Duration: {exercise.duration} min</p>
    </div>
  );
}

export default WorkoutCard;
