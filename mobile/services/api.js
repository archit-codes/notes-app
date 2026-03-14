import axios from "axios";

const API = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL
});

export const signup = (data) => API.post("/auth/signup", data);

export const login = (data) => API.post("/auth/login", data);

export const getProfile = (token) =>
  API.get("/auth/profile", {
    headers: { Authorization: `Bearer ${token}` }
  });

export const getNotes = (token) =>
  API.get("/notes", {
    headers: { Authorization: `Bearer ${token}` }
  });

export const createNote = (data, token) =>
  API.post("/notes", data, {
    headers: { Authorization: `Bearer ${token}` }
  });

export const deleteNote = (id, token) =>
  API.delete(`/notes/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });