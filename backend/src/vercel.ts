import app from "./app";
import { connectDB } from "./config/db.config";

let isConnected = false;

// Middleware to ensure DB connection is active before processing requests
app.use(async (req, res, next) => {
  if (!isConnected) {
    try {
      await connectDB();
      isConnected = true;
    } catch (err) {
      return next(err);
    }
  }
  next();
});

export default app;
