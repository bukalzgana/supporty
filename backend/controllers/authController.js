import User from "../models/User.js";
import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// @route   POST /api/auth/register
export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) return res.status(400).json({ message: "Хэрэглэгч бүртгэлтэй байна." });

  const user = await User.create({ name, email, password, role });
  const token = generateToken(user._id);

  res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

// @route   POST /api/auth/login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Имэйл буруу байна." });

  const isMatch = await user.matchPassword(password);
  if (!isMatch) return res.status(401).json({ message: "Нууц үг буруу байна." });

  const token = generateToken(user._id);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};
