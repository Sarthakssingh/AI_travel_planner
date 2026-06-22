# AI Travel Planner

AI Travel Planner is a full-stack web application that helps users generate personalized travel itineraries using AI. Users can register, log in, create trips based on destination, number of days, budget, and interests, and receive a day-by-day itinerary with budget estimates and hotel suggestions.

## Tech Stack

### Frontend
- Next.js
- Tailwind CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Features

- User registration and login
- Protected user dashboard
- Create AI-generated trips
- Personalized itinerary generation
- Budget estimation
- Hotel suggestions
- Trip details page
- Remove activity from itinerary
- Regenerate itinerary day
- Delete trip
- Multi-user trip isolation

## Project Structure

```bash
root/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── ...
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── ...
└── README.md
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:3000
```

Start backend:

```bash
npm run dev
```

### 3. Frontend setup

```bash
cd frontend
npm install
```

Create a `.env.local` file inside `frontend/` and add:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

## Authentication and Authorization

Authentication is handled using JWT. On login or registration, the backend returns a token that is stored on the client side and attached to protected API requests using the Authorization header.

For the current MVP version, route protection is handled on the frontend using token checks. Middleware-based protection was prepared but disabled because the current implementation uses localStorage instead of cookie-based authentication.

## AI Agent Design

The AI layer is responsible for:
- Generating a structured day-by-day travel itinerary
- Estimating travel budget
- Suggesting hotels based on destination and budget

The backend prepares prompt inputs from user selections such as destination, trip duration, budget type, and interests. The generated result is stored in MongoDB so each user can revisit and modify their own trip later.

## Architecture Overview

### Frontend
The frontend is built with Next.js App Router and Tailwind CSS. It includes:
- Authentication pages
- User dashboard
- Trip creation form
- Trip cards
- Trip details page

### Backend
The backend follows a modular Express structure with:
- Route handlers
- Controllers
- Database models
- Authentication middleware
- AI service integration

### Database
MongoDB stores:
- User accounts
- Trips
- Itinerary data
- Budget breakdown
- Hotel recommendations

Each trip is associated with its owner to enforce strict user-level data isolation.

## Key Design Decisions

- **Next.js + Tailwind CSS** were chosen for fast UI development and clean component structure.
- **Express + MongoDB** were chosen for flexible schema design and quick API development.
- **JWT auth** was used for a simple and scalable stateless authentication flow.
- **Frontend-based route protection** was used in the MVP to avoid cookie/middleware complexity during initial development.
- **Trip details page editing** was designed to support itinerary changes without regenerating the entire trip.

## Trade-offs

- Middleware-based auth protection is not enabled in the current MVP because the token is stored in localStorage.
- Activity editing is partially handled in the UI, while itinerary add/remove/regenerate actions are fully connected to backend APIs.
- The focus was on completing the assessment requirements quickly with a stable user flow before adding deeper production hardening.

## Custom Feature

### Smart Packing Checklist
A custom feature can be added to generate a suggested packing checklist based on destination, duration, and trip interests.

**Why this feature matters:**
It turns the itinerary from a planning-only tool into a more practical travel assistant. It helps users prepare for the trip, not just schedule it.

## Deployment

### Frontend
Deploy on Vercel.

### Backend
Deploy on Render.

### Required Environment Variables

#### Frontend
```env
NEXT_PUBLIC_API_BASE_URL=https://your-backend-url.onrender.com/api
```

#### Backend
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=https://your-frontend-url.vercel.app
```

## Known Limitations

- Middleware protection is disabled in the current version because authentication is not cookie-based yet.
- Manual redirect to dashboard was used during development while stabilizing auth flow.
- Some advanced edit operations may still need backend persistence improvements.

## Submission Checklist

- Public GitHub repository
- Public frontend deployment link
- Public backend deployment link
- 3–4 minute walkthrough video
- Complete README

## Future Improvements

- Move authentication from localStorage to secure HTTP-only cookies
- Re-enable Next.js middleware with cookie-based auth
- Add full activity edit persistence
- Add packing checklist feature
- Add export/share itinerary feature