import bcrypt from "bcrypt";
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

      return { token, existingUser };
    } catch (err) {
      throw err;
    }
  }

  async getUserProfile(userId) {
    try {
      const user =
        await this.userRepository.findUserByIdWithoutPassword(userId);
      if (!user) {
        throw new Error("User not found.");
      }
      return user;
    } catch (err) {
      throw err;
    }
  }

  async updatePassword(userId, oldPassword, newPassword) {
    try {
      const user = await this.userRepository.findUserById(userId);
      if (!user) {
        throw new Error("User with email not found.");
      }

      console.log("user from db in service : ", user);

      // check the current password in correct or not
      const isMatched = await bcrypt.compare(oldPassword, user.password);
      if (!isMatched) {
        throw new Error("Current password is Incorrect");
      }
      // now encrypt the password
      const hashedPassword = await bcrypt.hash(newPassword, 12);
      const result = await this.userRepository.updateUserPassword(
        userId,
        hashedPassword,
      );
      return result;
    } catch (err) {
      throw err;
    }
  }

  async updateUserProfile(userId, newUserData) {
    const { name, email, phone } = newUserData;
    try {
      const user = await this.userRepository.findUserById(userId);
      if (!user) {
        throw new Error("User with this email not exist.");
      }
      const updatedUser = { name, email, phone };
      console.log("updated user in server : ", updatedUser);
      const result = await this.userRepository.updateUser(userId, updatedUser);
      return result;
    } catch (err) {
      throw err;
    }
  }
}
