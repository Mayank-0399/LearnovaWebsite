# Learnova Academy

A full-stack education platform built with React, Tailwind CSS, Express, MongoDB, and JWT authentication.

## Features

- Responsive marketing website with Home, About, Services, Courses, and Contact sections
- Course search, category filters, and detailed course pages
- JWT sign up and sign in
- Student dashboard and course enrollment
- Admin dashboard to create, update, feature, and delete courses
- Contact form persisted in MongoDB
- Single-service Render deployment

## Local setup

1. Create `backend/.env` from `backend/.env.example`.
2. Run `npm run install:all`.
3. Run `npm run dev`.
4. Open `http://localhost:5173`.

The first user matching `ADMIN_EMAIL` becomes an admin. In production, set `ADMIN_PASSWORD` to automatically seed an admin account.

## Deploy to Render

1. Push this repository to GitHub.
2. In Render, choose **New > Blueprint** and select the repository.
3. Provide `MONGODB_URI` and `ADMIN_PASSWORD` when prompted.
4. Deploy. The included `render.yaml` handles the build, server, and health check.
