import { Router } from "express";
import {
  allUser,
  delUser,
  registerUser,
  updateUser,
} from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.post("/register", registerUser);

authRouter.get("/users", allUser);

authRouter.delete("/delete", delUser);

authRouter.patch("/update/:id", updateUser);

export default authRouter;
