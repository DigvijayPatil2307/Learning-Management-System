import { User } from "./user.model.js";
export default class UserRepository {
  async createUser(userData) {
    try {
      return await User.create(userData);
    } catch (err) {
      throw err;
    }
  }

  async findUserByEmail(email) {
    try {
      return await User.findOne({ email });
    } catch (err) {
      throw err;
    }
  }
}
