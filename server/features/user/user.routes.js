import express from "express";
import UserController from "./user.controller.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

export const router = express.Router();
const userController = new UserController();


console.log("Inside the user routes")

router.post("/signup", (req, res) => {
  userController.signUp(req, res);
});

router.post("/login", (req, res) => {
  userController.login(req, res);
});

router.get("/logout", (req, res) => {
  userController.logout(req, res);
});

router.get("/profile", authMiddleware, (req, res) => {
  userController.getUserProfile(req, res);
});

router.put("/reset", authMiddleware, (req, res) => {
  userController.updatePassword(req, res);
});

router.put("/update-profile", authMiddleware, (req, res) => {
  userController.updateUserProfile(req, res);
} )

