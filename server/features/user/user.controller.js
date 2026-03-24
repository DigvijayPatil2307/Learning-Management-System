import UserService from "./user.service.js";
export default class UserController {
  constructor() {
    this.userService = new UserService();
  }
  async signUp(req, res) {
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
      const { token, existingUser } = await this.userService.login({ email, password });

      // set token in cookie
      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000, // 1 day
      });
      return res
        .status(200)
        .json({ success: true, message: "User logged in successfully.", user : existingUser });
    } catch (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }
}
