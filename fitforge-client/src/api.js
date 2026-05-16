const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const handleResponse = async (res) => {
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `HTTP error! status: ${res.status}`);
  }
  return res.json();
};

export const api = {
  // Auth
  register: (data) => fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),

  login: (data) => fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),

  sendOTP: (data) => fetch(`${API_URL}/auth/send-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),

  verifyOTP: (data) => fetch(`${API_URL}/auth/verify-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),

  forgotPassword: (data) => fetch(`${API_URL}/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),

  resetPassword: (data) => fetch(`${API_URL}/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(handleResponse),

  // Workouts
  getWorkouts: (token) => fetch(`${API_URL}/workouts`, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(handleResponse),

  saveCustomWorkout: (data, token) => fetch(`${API_URL}/workouts/custom-log`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  }).then(handleResponse),

  getCustomWorkouts: (token) => fetch(`${API_URL}/workouts/custom-log`, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(handleResponse),

  getWorkoutStats: (token) => fetch(`${API_URL}/workouts/stats`, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(handleResponse),

  getPRs: (token) => fetch(`${API_URL}/workouts/prs`, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(handleResponse),

  getWorkoutProgress: (exercise, token) => fetch(`${API_URL}/workouts/progress/${encodeURIComponent(exercise)}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(handleResponse),

  // Nutrition/Foods
  searchFoods: (query) => fetch(`${API_URL}/foods?search=${query}`).then(handleResponse),

  createRazorpayOrder: (data, token) => fetch(`${API_URL}/payments/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  }).then(handleResponse),

  verifyRazorpayPayment: (data, token) => fetch(`${API_URL}/payments/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  }).then(handleResponse),

  // User Data (Placeholder endpoints)
  getProfile: (token) => fetch(`${API_URL}/users/profile`, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(handleResponse),
};
