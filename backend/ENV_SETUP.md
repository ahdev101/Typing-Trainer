# Environment Variables Setup

Create a `.env` file in the `backend/` directory with the following variables:

```
MONGODB_URI=your-mongodb-atlas-connection-string-here
PORT=4000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
```

## Getting MongoDB Atlas Connection String

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or sign in
3. Create a new cluster (free tier is fine)
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Copy the connection string
7. Replace `<password>` with your database user password
8. Replace `<dbname>` with your database name (e.g., `typing-speed`)

Example:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/typing-speed?retryWrites=true&w=majority
```

**Note**: If you don't set up MongoDB, the app will still work using localStorage fallback for storing results.

