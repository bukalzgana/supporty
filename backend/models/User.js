import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Нэр оруулна уу"],
  },
  email: {
    type: String,
    required: [true, "Имэйл хаяг оруулна уу"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Нууц үг оруулна уу"],
  },
  role: {
    type: String,
    enum: ["user", "agent", "admin"],
    default: "user",
  },
}, { timestamps: true });

// Password encryption
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Password compare method
userSchema.methods.matchPassword = function(password) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model("User", userSchema);
