# Quick Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (optional - app works with localStorage fallback)

## Step 1: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```
MONGODB_URI=your-mongodb-atlas-connection-string
PORT=4000
```

See `backend/ENV_SETUP.md` for MongoDB Atlas setup instructions.

Start the backend:
```bash
npm start
# or for development
npm run dev
```

Backend runs on: http://localhost:4000

## Step 2: Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: http://localhost:3000

## Step 3: Test the Application

1. Open http://localhost:3000 in your browser
2. Select difficulty and duration
3. Click "Start Test"
4. Type the displayed passage
5. View your results and history!

## Troubleshooting

### Backend won't start
- Check if port 4000 is already in use
- Verify `.env` file exists in `backend/` directory
- MongoDB connection is optional - app works without it

### Frontend won't start
- Check if port 3000 is already in use
- Make sure all dependencies are installed (`npm install`)

### API errors
- Verify backend is running on port 4000
- Check browser console for CORS errors
- App will automatically use localStorage if backend is unavailable

## Production Build

### Frontend
```bash
cd frontend
npm run build
```

Build output will be in `frontend/build/`

### Backend
The backend is production-ready. For deployment:
- Use a process manager like PM2
- Set environment variables on your hosting platform
- Configure CORS if needed

