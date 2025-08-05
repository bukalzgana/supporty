// routes/ticketRoutes.js
import express from "express";
import { createTicket, getUserTickets } from "../controllers/ticketController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createTicket);
router.get("/", authMiddleware, getUserTickets);

export default router;
