# Deployment Guide - Typing Speed Trainer

Complete step-by-step deployment guide for **Vercel (Frontend)** + **Railway (Backend)**

## Prerequisites

- ✅ GitHub account (code should be pushed to GitHub)
- ✅ MongoDB Atlas account (free tier)
- ✅ Vercel account (free tier)
- ✅ Railway account (free tier available)

---

## Step 1: Set Up MongoDB Atlas

### 1.1 Create Account & Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"** or **"Sign In"**
3. Create a free account (if new)
4. After login, click **"Create a Deployment"**
5. Select **"M0 Free"** tier (Free Forever)
6. Choose a cloud provider (AWS recommended)
7. Select a region closest to you
8. Click **"Create Deployment"**
9. Wait 3-5 minutes for cluster creation

### 1.2 Configure Database Access

1. Click **"Database Access"** in left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Username: `typing-speed-user` (or your choice)
5. Password: Click **"Autogenerate Secure Password"** or create your own
   - **⚠️ SAVE THIS PASSWORD!** You'll need it later
6. Database User Privileges: **"Atlas admin"** (or "Read and write to any database")
7. Click **"Add User"**

### 1.3 Configure Network Access

1. Click **"Network Access"** in left sidebar
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - This adds `0.0.0.0/0` to whitelist
   - For production, you can restrict to specific IPs later
4. Click **"Confirm"**

### 1.4 Get Connection String

1. Go back to **"Deployments"** (or click "Database" in sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Driver: **Node.js**
5. Version: **5.5 or later**
6. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
7. **Replace placeholders:**
   - Replace `<username>` with your database username (e.g., `typing-speed-user`)
   - Replace `<password>` with your database password
   - Add database name: Replace `?retryWrites=true&w=majority` with `/typing-speed?retryWrites=true&w=majority`

**Final connection string should look like:**
```
mongodb+srv://typing-speed-user:YourPassword123@cluster0.xxxxx.mongodb.net/typing-speed?retryWrites=true&w=majority
```

**✅ Save this connection string - you'll need it in Step 3!**

---

## Step 2: Deploy Backend to Railway

### 2.1 Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click **"Start a New Project"** or **"Login"**
3. Sign in with **GitHub** (recommended)
4. Authorize Railway to access your GitHub

### 2.2 Create New Project

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. If prompted, authorize Railway to access your repositories
4. Find and select your **Typingspeed** repository
5. Click **"Deploy Now"**

### 2.3 Configure Backend Service

1. Railway will detect your project automatically
2. You should see a service being created
3. Click on the service to configure it
4. Go to **"Settings"** tab
5. Set **Root Directory** to: `backend`
6. Railway will automatically detect it's a Node.js app

### 2.4 Add Environment Variables

1. Go to **"Variables"** tab in Railway
2. Click **"New Variable"** and add these one by one:

   **Variable 1:**
   - Name: `MONGODB_URI`
   - Value: `mongodb+srv://typing-speed-user:YourPassword@cluster0.xxxxx.mongodb.net/typing-speed?retryWrites=true&w=majority`
   - (Use your actual connection string from Step 1.4)

   **Variable 2:**
   - Name: `JWT_SECRET`
   - Value: Generate a random string (you can use: https://randomkeygen.com/ or run: `openssl rand -base64 32`)
   - Example: `aB3$kL9@mN2pQ7rS5tU8vW1xY4zA6bC0dE`

   **Variable 3:**
   - Name: `JWT_EXPIRE`
   - Value: `7d`

   **Variable 4:**
   - Name: `PORT`
   - Value: `4000`
   - (Railway sets this automatically, but good to have)

   **Variable 5:**
   - Name: `FRONTEND_URL`
   - Value: `http://localhost:3000` (we'll update this after deploying frontend)

### 2.5 Deploy

1. Railway will automatically start building and deploying
2. Watch the **"Deployments"** tab for progress
3. Wait 2-3 minutes for deployment to complete
4. Once deployed, Railway will provide a URL like: `https://your-app-name.up.railway.app`
5. **✅ Copy this URL - you'll need it for the frontend!**

### 2.6 Test Backend

1. Open a new browser tab
2. Visit: `https://your-backend-url.railway.app/api/health`
3. You should see:
   ```json
   {"status":"ok","message":"Typing Speed Trainer API is running"}
   ```
4. If you see this, your backend is working! ✅

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** or **"Log In"**
3. Sign in with **GitHub** (recommended)
4. Authorize Vercel to access your GitHub

### 3.2 Import Project

1. Click **"Add New..."** → **"Project"**
2. Find and select your **Typingspeed** repository
3. Click **"Import"**

### 3.3 Configure Frontend

1. **Framework Preset:** Select **"Create React App"** (or it auto-detects)
2. **Root Directory:** Click **"Edit"** and set to: `frontend`
3. **Build Command:** Should be: `npm run build` (auto-filled)
4. **Output Directory:** Should be: `build` (auto-filled)
5. **Install Command:** Should be: `npm install` (auto-filled)

### 3.4 Add Environment Variables

1. Scroll down to **"Environment Variables"** section
2. Click **"Add"** or **"Add Another"**
3. Add this variable:
   - **Key:** `REACT_APP_API_URL`
   - **Value:** `https://your-backend-url.railway.app`
     - (Use the Railway URL you copied in Step 2.5)
   - **Environment:** Select all (Production, Preview, Development)

### 3.5 Deploy

1. Click **"Deploy"** button at the bottom
2. Wait 2-3 minutes for build to complete
3. Vercel will show build progress in real-time
4. Once deployed, Vercel will provide a URL like: `https://your-app-name.vercel.app`
5. **✅ Copy this URL!**

### 3.6 Test Frontend

1. Visit your Vercel URL
2. The app should load
3. Try registering/logging in (may show errors until we update CORS)

---

## Step 4: Connect Frontend and Backend

### 4.1 Update Backend CORS

1. Go back to **Railway** → Your backend service
2. Go to **"Variables"** tab
3. Find `FRONTEND_URL` variable
4. Click **"Edit"** (or delete and recreate)
5. Update the value to your **Vercel URL**:
   ```
   https://your-app-name.vercel.app
   ```
6. Railway will automatically redeploy (watch the Deployments tab)

### 4.2 Wait for Redeploy

1. Wait 1-2 minutes for Railway to redeploy
2. Check that deployment is successful

---

## Step 5: Final Testing

### 5.1 Test Complete Flow

1. **Visit your Vercel frontend URL**
2. **Test Registration:**
   - Click "Register" or "Sign Up"
   - Create a new account
   - Should work without errors
3. **Test Login:**
   - Log in with your credentials
   - Should work without errors
4. **Test Typing Test:**
   - Select difficulty and duration
   - Start a typing test
   - Complete the test
   - Results should be saved
5. **Test History:**
   - Check if your test results appear in history
   - Should show saved results from database

### 5.2 Verify Database Connection

1. Go to **MongoDB Atlas** → **"Database"** → **"Browse Collections"**
2. You should see:
   - `typing-speed` database
   - `users` collection (with registered users)
   - `testresults` collection (with test results)
3. If you see data here, everything is working! ✅

---

## Troubleshooting

### Backend Issues

**Problem:** Backend returns 500 errors
- **Solution:** Check Railway logs (Deployments → View Logs)
- Verify `MONGODB_URI` is correct
- Check MongoDB Atlas network access

**Problem:** CORS errors in browser console
- **Solution:** 
  - Verify `FRONTEND_URL` in Railway matches your Vercel URL exactly
  - Make sure there's no trailing slash
  - Wait for Railway to redeploy after changing variables

**Problem:** Backend can't connect to MongoDB
- **Solution:**
  - Check MongoDB Atlas IP whitelist includes `0.0.0.0/0`
  - Verify connection string is correct
  - Check database user password is correct

### Frontend Issues

**Problem:** Frontend shows "Cannot connect to API"
- **Solution:**
  - Check `REACT_APP_API_URL` in Vercel matches Railway URL
  - Redeploy frontend after changing environment variables
  - Check browser console for specific errors

**Problem:** Build fails on Vercel
- **Solution:**
  - Check build logs in Vercel
  - Make sure all dependencies are in `package.json`
  - Try building locally: `cd frontend && npm run build`

### MongoDB Issues

**Problem:** Connection timeout
- **Solution:**
  - Check MongoDB Atlas network access
  - Verify connection string format
  - Check if cluster is running (not paused)

---

## Post-Deployment Checklist

- [ ] Backend health check works (`/api/health`)
- [ ] Frontend loads correctly
- [ ] User registration works
- [ ] User login works
- [ ] Typing test works
- [ ] Results are saved to database
- [ ] History panel shows saved results
- [ ] CORS is configured correctly
- [ ] Environment variables are set
- [ ] MongoDB connection is working
- [ ] Data appears in MongoDB Atlas

---

## Updating Your Deployment

### Update Backend

1. Make changes to your code
2. Push to GitHub: `git push`
3. Railway will automatically redeploy

### Update Frontend

1. Make changes to your code
2. Push to GitHub: `git push`
3. Vercel will automatically redeploy

### Update Environment Variables

1. **Railway:** Variables tab → Update → Auto-redeploys
2. **Vercel:** Settings → Environment Variables → Update → Redeploy manually

---

## Cost Estimate

- **MongoDB Atlas:** FREE (M0 tier - 512MB storage)
- **Vercel:** FREE (Hobby plan - unlimited projects)
- **Railway:** FREE (500 hours/month), then $5/month

**Total: FREE** (with free tiers) or **$5/month** (if Railway free tier expires)

---

## Support & Resources

- **Railway Docs:** https://docs.railway.app
- **Vercel Docs:** https://vercel.com/docs
- **MongoDB Atlas Docs:** https://docs.atlas.mongodb.com

Good luck with your deployment! 🚀
