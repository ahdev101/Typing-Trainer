# Typing Speed Trainer

A complete, production-ready web application for improving typing speed and accuracy. Built with React, Node.js, Express, and MongoDB.

## Features

- ✏️ **Interactive Typing Tests** with real-time metrics
- 🎯 **Three Difficulty Levels**: Beginner, Intermediate, Advanced
- ⏱️ **Flexible Test Durations**: 30s, 60s, 120s
- 📊 **Real-Time Statistics**: WPM, Accuracy, Errors, Correct Characters
- 💾 **Results History**: Last 10 tests with WPM trend chart
- 🌙 **Light/Dark Theme**: Toggle with persistent preference
- 📱 **Fully Responsive**: Mobile-first design
- 🔄 **Offline Support**: LocalStorage fallback when backend is unavailable

## Tech Stack

### Frontend
- React 18
- Chart.js (for WPM trend visualization)
- CSS3 with CSS Variables for theming

### Backend
- Node.js + Express
- MongoDB Atlas (with Mongoose ORM)
- RESTful API

## Project Structure

```
Typingspeed/
├── backend/
│   ├── server.js              # Express server
│   ├── models/
│   │   └── TestResult.js      # MongoDB schema
│   ├── controllers/
│   │   └── resultsController.js
│   ├── routes/
│   │   └── resultsRoutes.js
│   ├── .env                   # Environment variables
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js             # Main app component
│   │   ├── App.css
│   │   ├── index.js           # React entry point
│   │   ├── index.css          # Global styles
│   │   └── components/
│   │       ├── TypingTest.js
│   │       ├── TypingTest.css
│   │       ├── ResultsPanel.js
│   │       ├── ResultsPanel.css
│   │       ├── HistoryPanel.js
│   │       ├── HistoryPanel.css
│   │       ├── ThemeToggle.js
│   │       └── ThemeToggle.css
│   └── package.json
│
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB instance)

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Add your MongoDB Atlas connection string
MONGODB_URI=your-mongodb-atlas-connection-string-here
PORT=4000

# Start the server
npm start

# Or for development with auto-reload
npm run dev
```

The backend server will run on `http://localhost:4000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will run on `http://localhost:3000` (default React port)

### 3. MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string from "Connect" → "Connect your application"
4. Replace `<password>` with your database user password
5. Add your connection string to `backend/.env` as `MONGODB_URI`

**Note**: If MongoDB is not configured, the app will still work using localStorage fallback for storing results.

## API Endpoints

### POST /api/results
Save a new test result.

**Request Body:**
```json
{
  "difficulty": "beginner",
  "duration": 60,
  "wpm": 72,
  "accuracy": 94,
  "errors": 8,
  "correctChars": 260
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "difficulty": "beginner",
    "duration": 60,
    "wpm": 72,
    "accuracy": 94,
    "errors": 8,
    "correctChars": 260,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### GET /api/results
Get last 10 test results.

**Query Parameters:**
- `userId` (optional): Filter by user ID

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

### GET /api/health
Health check endpoint.

## Usage

1. **Select Difficulty**: Choose Beginner, Intermediate, or Advanced
2. **Select Duration**: Choose 30s, 60s, or 120s
3. **Start Test**: Click "Start Test" button
4. **Type the Passage**: Type the displayed text as accurately as possible
5. **View Results**: After time expires, see your WPM, accuracy, and other metrics
6. **Check History**: View your last 10 tests with WPM trend chart
7. **Toggle Theme**: Use the theme toggle button to switch between light/dark modes

## Features in Detail

### Real-Time Metrics
- **WPM (Words Per Minute)**: Calculated based on correct characters typed
- **Accuracy**: Percentage of correctly typed characters
- **Errors**: Count of incorrect characters
- **Timer**: Countdown showing remaining time

### Character Highlighting
- **Current Character**: Highlighted with yellow background and blinking cursor
- **Correct Characters**: Green text
- **Incorrect Characters**: Red text with light red background

### Offline Support
If the backend is unavailable, the app automatically falls back to localStorage:
- Results are saved locally
- History is loaded from localStorage
- Seamless user experience

## Environment Variables

### Backend (.env)
```
MONGODB_URI=your-mongodb-atlas-connection-string
PORT=4000
```

## Building for Production

### Frontend
```bash
cd frontend
npm run build
```

This creates an optimized production build in `frontend/build/`

### Backend
The backend is already production-ready. For production deployment:
- Use a process manager like PM2
- Set up environment variables on your hosting platform
- Configure CORS if frontend is on a different domain

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC

## Contributing

Feel free to submit issues and enhancement requests!

