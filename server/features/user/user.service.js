import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserRepository from "./user.repository.js";
import { generateToken } from "../../utils/generateToken.js";
export default class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }
  async signUp(userData) {
    try {
      const { name, email, password } = userData;
      if (!name || !email || !password) {
        throw new Error("All field are required.");
      }

      // check existing user
      let existingUser = await this.userRepository.findUserByEmail(email);
      if (existingUser) {
        throw new Error("User with Email is already exists.");
      }

      // now bcrypt the password
      let hashedPassword = await bcrypt.hash(password, 12);

      // now create new user
      let newUser = await this.userRepository.createUser({
        name,
        email,
        password: hashedPassword,
      });
      return newUser;
    } catch (err) {
      throw err;
    }
  }

  async login(userData) {
    try {
      const { email, password } = userData;
      // check is user have signup or not
      let existingUser = await this.userRepository.findUserByEmail(email);
      if (!existingUser) {
        throw new Error("User not exist , Create Account.");
      }
      let isMatched = await bcrypt.compare(password, existingUser.password);
      if (!isMatched) {
        throw new Error("Invalid Crendentials.");
      }

      const token = generateToken(existingUser);

      return{token , existingUser};
    } catch (err) {
      throw err;
    }
  }
}
