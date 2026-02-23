import express from "express";
import { sendContactMail } from "../controllers/mail.controller.js";

const router = express.Router();

// POST: /api/mail/send
router.post("/send", sendContactMail);

export default router;