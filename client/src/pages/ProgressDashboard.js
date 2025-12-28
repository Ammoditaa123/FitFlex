import React from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const weightData = [
  { week: 'Week 1', weight: 72 },
  { week: 'Week 2', weight: 71 },
  { week: 'Week 3', weight: 69.5 },
  { week: 'Week 4', weight: 68 }
];

const workoutData = [
  { day: 'Mon', workouts: 1 },
  { day: 'Tue', workouts: 1 },
  { day: 'Wed', workouts: 0 },
  { day: 'Thu', workouts: 1 },
  { day: 'Fri', workouts: 1 },
  { day: 'Sat', workouts: 2 },
  { day: 'Sun', workouts: 0 }
];

function StatCard({ title, value }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h4">{value}</Typography>
      </CardContent>
    </Card>
  );
}

function ProgressDashboard() {
  return (
    <Container maxWidth="lg" sx={{ mt: 6 }}>
      <Typography variant="h4" gutterBottom>
        📊 Fitness Dashboard
      </Typography>

      {/* STAT CARDS */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <StatCard title="Current Weight" value="68 kg" />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Target Weight" value="55 kg" />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="BMI" value="22.1" />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Active Days" value="18 / 30" />
        </Grid>
      </Grid>

      {/* CHARTS */}
      <Grid container spacing={3} sx={{ mt: 1 }}>
        {/* Weight Progress */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Weight Progress</Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weightData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="weight"
                      strokeWidth={3}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Workout Consistency */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Workout Consistency</Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={workoutData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="workouts" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* AI INSIGHT */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6">🤖 AI Fitness Insight</Typography>
          <Typography color="text.secondary">
            You are most consistent on weekdays. Increasing cardio by 10 minutes
            may help you reach your goal faster.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}

export default ProgressDashboard;
