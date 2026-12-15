// services/api.js
// This file sets up a central Axios instance so all frontend pages talk to the same backend URL.
// It also attaches the student's JWT token automatically and exports shared skill categories.

import axios from 'axios';

export const CATEGORIES = [
  'All',
  'Graphic Design',
  'Web Development',
  'Video Editing',
  'Presentation & Notes',
  'Content Writing',
  'Tutoring & Coding Help',
];

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Before sending any request, attach the JWT token from localStorage if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('campusgigs_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Helper functions for saving favorite gigs locally per student account
export const getSavedGigIds = (userId) => {
  if (!userId) return [];
  try {
    const raw = localStorage.getItem(`campusgigs_saved_${userId}`);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
};

export const toggleSavedGigId = (userId, gigId) => {
  if (!userId) return [];
  const current = getSavedGigIds(userId);
  const exists = current.includes(gigId);
  const updated = exists ? current.filter((id) => id !== gigId) : [...current, gigId];
  localStorage.setItem(`campusgigs_saved_${userId}`, JSON.stringify(updated));
  return updated;
};

export default api;
