import React from 'react';
import { Container, Typography, TextField, Button, Box } from '@mui/material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { getWorkoutPlan } from '../services/api';

const ProfileSchema = Yup.object().shape({
  age: Yup.number().required('Required'),
  height: Yup.number().required('Required'),
  weight: Yup.number().required('Required'),
  fitnessLevel: Yup.string().required('Required'),
  goal: Yup.string().required('Required'),
  timePerDay: Yup.number().required('Required'),
});

function Profile() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Typography variant="h4" gutterBottom>Tell us about yourself</Typography>
      <Formik
        initialValues={{
          age: '',
          height: '',
          weight: '',
          fitnessLevel: '',
          goal: '',
          timePerDay: '',
        }}
        validationSchema={ProfileSchema}
        onSubmit={async (values) => {
          try {
            const plan = await getWorkoutPlan(values);
            localStorage.setItem('workoutPlan', JSON.stringify(plan));
            navigate('/workout-plan');
          } catch (err) {
            alert('Failed to generate plan');
          }
        }}
      >
        {({ errors, touched, handleChange }) => (
          <Form>
            {['age', 'height', 'weight', 'fitnessLevel', 'goal', 'timePerDay'].map((field) => (
              <TextField
                key={field}
                fullWidth
                margin="normal"
                label={field.charAt(0).toUpperCase() + field.slice(1)}
                name={field}
                onChange={handleChange}
                error={touched[field] && Boolean(errors[field])}
                helperText={touched[field] && errors[field]}
              />
            ))}
            <Box mt={3}>
              <Button variant="contained" color="primary" fullWidth type="submit">
                Generate Workout Plan
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Container>
  );
}

export default Profile;
