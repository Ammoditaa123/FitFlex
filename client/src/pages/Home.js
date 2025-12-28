import React from 'react';
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardContent
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

function FeatureCard({ title, description, icon }) {
  return (
    <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
      <CardContent>
        <Typography variant="h3">{icon}</Typography>
        <Typography variant="h6" sx={{ mt: 1 }}>
          {title}
        </Typography>
        <Typography color="text.secondary">
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}

function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* HERO SECTION */}
      <Box
        sx={{
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          background:
            'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
          color: 'white'
        }}
      >
        <Container>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h2" fontWeight="bold">
                Your AI-Powered <br /> Fitness Coach
              </Typography>

              <Typography variant="h6" sx={{ mt: 2, mb: 4 }}>
                Personalized workouts, smart diet plans, and real-time
                progress tracking — all tailored just for you.
              </Typography>

              <Button
                size="large"
                variant="contained"
                color="success"
                onClick={() => navigate('/signup')}
                sx={{ mr: 2 }}
              >
                Get Started
              </Button>

              <Button
                size="large"
                variant="outlined"
                color="inherit"
                onClick={() => navigate('/login')}
              >
                Login
              </Button>
            </Grid>

            <Grid item xs={12} md={6} textAlign="center">
              <Typography variant="h1">🤖💪</Typography>
              <Typography variant="subtitle1">
                AI that understands your body
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FEATURES */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Why Choose FitAI?
        </Typography>

        <Grid container spacing={4} sx={{ mt: 3 }}>
          <Grid item xs={12} md={4}>
            <FeatureCard
              icon="🏋️"
              title="AI Workout Plans"
              description="Customized workouts based on your age, weight, goals, and time."
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <FeatureCard
              icon="🥗"
              title="Smart Diet Guidance"
              description="Nutrition plans that adapt to your lifestyle and preferences."
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <FeatureCard
              icon="📊"
              title="Progress Tracking"
              description="Visual charts to track weight, workouts, and consistency."
            />
          </Grid>
        </Grid>
      </Container>

      {/* HOW IT WORKS */}
      <Box sx={{ backgroundColor: '#f5f5f5', py: 8 }}>
        <Container>
          <Typography variant="h4" align="center" gutterBottom>
            How It Works
          </Typography>

          <Grid container spacing={4} sx={{ mt: 3 }}>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h3">1️⃣</Typography>
              <Typography variant="h6">Enter Your Details</Typography>
              <Typography color="text.secondary">
                Tell us about your body, goals, and schedule.
              </Typography>
            </Grid>

            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h3">2️⃣</Typography>
              <Typography variant="h6">AI Builds Your Plan</Typography>
              <Typography color="text.secondary">
                Our AI creates a personalized workout and diet plan.
              </Typography>
            </Grid>

            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h3">3️⃣</Typography>
              <Typography variant="h6">Track & Improve</Typography>
              <Typography color="text.secondary">
                Monitor progress and let AI optimize your routine.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FINAL CTA */}
      <Box sx={{ py: 6 }}>
        <Container textAlign="center">
          <Typography variant="h4" gutterBottom>
            Start Your Fitness Journey Today 🚀
          </Typography>

          <Button
            size="large"
            variant="contained"
            color="primary"
            onClick={() => navigate('/signup')}
          >
            Join FitAI Now
          </Button>
        </Container>
      </Box>
    </>
  );
}

export default Home;
