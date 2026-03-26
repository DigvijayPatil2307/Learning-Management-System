import UserService from "./user.service.js";
import { ObjectId } from "mongodb";
export default class UserController {
  constructor() {
    this.userService = new UserService();
  }
  async signUp(req, res) {
    console.log("Inside the signUp route");
    try {
      const { name, email, password } = req.body;
      let user = await this.userService.signUp({ name, email, password });
      return res.status(201).json({
        success: true,
        message: "User created successfully.",
        user,
      });
    } catch (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const { token, existingUser } = await this.userService.login({
        email,
        password,
      });

      // set token in cookie
      res.cookie("token", token, {
        maxAge: 24 * 60 * 60 * 1000, // 1 day
      });
      return res.status(200).json({
        success: true,
        message: "User logged in successfully.",
        user: existingUser,
      });
    } catch (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }

  async logout(req, res) {
    try {
      return res.status(200).cookie("token", "", { maxAge: 0 }).json({
        message: "Logged Out Successfully",
        success: true,
      });
    } catch (err) {
      return res.status(400).json({
        err: err.message,
        success: false,
        message: "Failed to logout",
      });
    }
  }

  async getUserProfile(req, res) {
    console.log("inside the user Profile with userId ", req.userId);
    try {
      const userId = new ObjectId(req.userId); // logged in user id
      const user = await this.userService.getUserProfile(userId);
      return res.status(200).json({ success: true, user });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async updatePassword(req, res) {
    const { oldPassword, newPassword } = req.body;
    console.log("Old : ", oldPassword, "new : ", newPassword);
    const userId = new ObjectId(req.userId);
    console.log("User Id :", userId);
    try {
      await this.userService.updatePassword(userId, oldPassword, newPassword);
      return res
        .status(200)
        .json({ success: true, message: "Password updated successfully." });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async updateUserProfile(req, res) {
    const { name, email, phone } = req.body;
    const userId = new ObjectId(req.userId);
    const userData = { name, email, phone };
    try {
      await this.userService.updateUserProfile(userId, userData);
      return res
        .status(200)
        .json({ success: true, message: "Profile updated successfully." });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}
