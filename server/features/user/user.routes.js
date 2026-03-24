import express from "express";
import UserController from "./user.controller.js";

export const router = express.Router();
const userController = new UserController();

router.post("/signup", (req, res) => {
  userController.signUp(req, res);
});

router.post("/login", (req, res) => {
  userController.login(req, res);
});
