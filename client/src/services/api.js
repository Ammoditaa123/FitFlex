import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
});


export const loginUser = async (data) => {
  const res = await api.post('/auth/login', data);
  return res.data;
};


export const getWorkoutPlan = async (data) => {
  const res = await api.post('/generate-workout', data);
  return res.data;
};

export default api;
