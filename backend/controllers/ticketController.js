// controllers/ticketController.js

import Ticket from "../models/Ticket.js";

export const createTicket = async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.user.id;

    const newTicket = new Ticket({ title, description, user: userId });
    await newTicket.save();

    res.status(201).json(newTicket);
  } catch (error) {
    res.status(500).json({ message: "Ticket үүсгэхэд алдаа гарлаа" });
  }
};

export const getUserTickets = async (req, res) => {
  try {
    const userId = req.user.id;
    const tickets = await Ticket.find({ user: userId }).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: "Тасалбаруудыг авахад алдаа гарлаа" });
  }
};
