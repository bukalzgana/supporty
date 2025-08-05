// index.js
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// DB холболт
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });

// Үндсэн test route
app.get('/', (req, res) => {
  res.send('Welcome to the SupportAss API');
});

// Auth Routes ашиглах
app.use('/api/auth', authRoutes);
app.use("/api/tickets", ticketRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
