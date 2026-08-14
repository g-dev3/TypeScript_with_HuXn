import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "User name must required."],
      trim: true,
      maxlength: 50,
    },
    email: {
      type: String,
      required: [true, "User email must required."],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/\S+@\S+\.\S+/, "Please add valid email adress"],
    },
    password: {
      type: String,
      required: [true, "Password is required."],
      minlength: 6,
    },
  },
  {
    timestamps: true,
  },
);

export const User = mongoose.model("user", userSchema);
