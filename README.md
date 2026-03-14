# Notes App (React Native + Node.js)

A simple full-stack **Notes Application** built using **React Native (Expo)** for the frontend and **Node.js + Express + MongoDB** for the backend.

The app allows users to:

* Sign up
* Log in
* Create notes
* View their notes
* Delete notes
* View their profile

This project was built as part of a **React Native lab assignment**.

---

# Tech Stack

## Frontend

* React Native
* Expo
* Expo Router
* Axios
* AsyncStorage

## Backend

* Node.js
* Express.js
* MongoDB
* JWT Authentication
* bcrypt password hashing

---

# Project Structure

```
notes-app
│
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   ├── middleware
│   │   └── server.js
│   │
│   ├── package.json
│   └── .gitignore
│
├── mobile
│   ├── app
│   │   ├── index.js
│   │   ├── signup.js
│   │   ├── notes.js
│   │   ├── addNote.js
│   │   └── profile.js
│   │
│   ├── components
│   ├── services
│   │   └── api.js
│   │
│   ├── assets
│   └── .env
│
└── README.md
```

---

# Features

### Authentication

* User signup
* User login
* JWT-based authentication
* Protected API routes

### Notes Management

* Create notes
* View notes
* Delete notes

### Profile

* View logged-in user details
* Logout functionality

---

# Backend Setup

Navigate to backend folder:

```
cd backend
```

Install dependencies:

```
npm install
```

Run the backend server:

```
npm run dev
```

Server runs at:

```
http://localhost:5000
```

---

# Mobile App Setup

Navigate to mobile folder:

```
cd mobile
```

Install dependencies:

```
npm install
```

Create `.env` file:

```
EXPO_PUBLIC_API_URL=http://localhost:5000
```

Start the Expo app:

```
npm start
```

Open the app using:

* Expo Go (mobile device)
* Web browser
* Android emulator

---

# API Endpoints

## Authentication

POST `/auth/signup`
Create a new user

POST `/auth/login`
Login and receive JWT token

GET `/auth/profile`
Get logged-in user profile

---

## Notes

POST `/notes`
Create a note

GET `/notes`
Get all notes for the logged-in user

DELETE `/notes/:id`
Delete a note

---

# Security

* Passwords are hashed using **bcrypt**
* Authentication handled with **JWT**
* Protected routes require a valid token

---

# Future Improvements

* Edit notes
* Better UI styling
* Dockerized backend
* Persistent login
* Improved error handling

---

# Author

Archit Mathur
