import express from "express";
import cors from "cors";
import "dotenv/config";

import mailRoutes from "./routes/mail.route.js";
import { verifyMailer } from "./utils/mailer.js";

// App config
const app = express();
const port = process.env.PORT || 5000;

// Middlewares
app.use(express.json());
app.use(cors());

// Test API
app.get("/", (req, res) => {
  res.send("🚀 API WORKING");
});

// Routes
app.use("/api/mail", mailRoutes);

// Start server
app.listen(port, async () => {
  console.log(`🚀 Server Started on port ${port}`);
  await verifyMailer(); // optional check
});
