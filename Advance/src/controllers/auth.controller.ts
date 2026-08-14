import { Request, Response } from "express";
import { User } from "../models/auth.model.js";
import { UpdateUserBody, UserBody, UserParams } from "../types/auth.types.js";

export const registerUser = async (
  req: Request<{}, {}, UserBody>,
  res: Response,
) => {
  const { username, email, password } = req.body;
  const user = await User.create({
    username,
    email,
    password,
  });
  console.log(user);

  res.status(201).json({
    message: "User registered successfully.",
    user,
  });
};

export const allUser = async (req: Request, res: Response) => {
  const alluser = await User.find();

  res.status(200).json({
    message: "All User Fatched.",
    alluser,
  });
};

export const delUser = async (
  req: Request<{}, {}, UserBody>,
  res: Response,
) => {
  const { email } = req.body;
  await User.findOneAndDelete({
    email,
  });
  res.status(200).json({ message: "User Deleted successfully." });
};

export const updateUser = async (
  req: Request<UserParams, {}, UpdateUserBody>,
  res: Response,
) => {
  const { username, email, password } = req.body;
  const id = req.params.id;
  const user = await User.findOneAndUpdate(
    { _id: id },
    {
      username,
      email,
      password,
    },
    {
      new: true,
    },
  );
  res.status(200).json({
    message: "User updated successfully.",
    user,
  });
};
