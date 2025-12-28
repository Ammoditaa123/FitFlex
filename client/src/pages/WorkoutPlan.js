import React from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Box,
  Divider
} from '@mui/material';

const workoutPlan = {
  goal: 'Fat Loss',
  level: 'Beginner',
  duration: '45 mins',
  warmup: [
    'Jumping Jacks – 1 min',
    'Arm Circles – 30 sec',
    'High Knees – 1 min'
  ],
  mainWorkout: [
    { name: 'Squats', sets: 3, reps: 12, rest: '60 sec' },
    { name: 'Push-ups', sets: 3, reps: 10, rest: '60 sec' },
    { name: 'Plank', sets: 3, reps: '30 sec', rest: '45 sec' },
    { name: 'Lunges', sets: 3, reps: 10, rest: '60 sec' }
  ],
  cooldown: [
    'Hamstring Stretch – 1 min',
    'Quad Stretch – 1 min',
    'Deep Breathing – 2 min'
  ]
};

function WorkoutPlan() {
  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      {/* HEADER */}
      <Typography variant="h4" gutterBottom>
        🏋️ Your AI Workout Plan
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Chip label={`Goal: ${workoutPlan.goal}`} sx={{ mr: 1 }} />
        <Chip label={`Level: ${workoutPlan.level}`} sx={{ mr: 1 }} />
        <Chip label={`Time: ${workoutPlan.duration}`} />
      </Box>

      {/* WARM-UP */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6">🔥 Warm-up</Typography>
          <Divider sx={{ my: 1 }} />
          {workoutPlan.warmup.map((item, i) => (
            <Typography key={i}>• {item}</Typography>
          ))}
        </CardContent>
      </Card>

      {/* MAIN WORKOUT */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6">💪 Main Workout</Typography>
          <Divider sx={{ my: 2 }} />
          <Grid container spacing={2}>
            {workoutPlan.mainWorkout.map((ex, i) => (
              <Grid item xs={12} sm={6} key={i}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1">{ex.name}</Typography>
                    <Typography variant="body2">
                      Sets: {ex.sets} | Reps: {ex.reps}
                    </Typography>
                    <Typography variant="body2">
                      Rest: {ex.rest}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* COOL DOWN */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6">🧘 Cool-down</Typography>
          <Divider sx={{ my: 1 }} />
          {workoutPlan.cooldown.map((item, i) => (
            <Typography key={i}>• {item}</Typography>
          ))}
        </CardContent>
      </Card>

      {/* ACTION BUTTONS */}
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
        <Button variant="contained" color="success">
          ✅ Mark as Completed
        </Button>
        <Button variant="outlined">
          🔄 Regenerate Plan
        </Button>
      </Box>
    </Container>
  );
}

export default WorkoutPlan;
