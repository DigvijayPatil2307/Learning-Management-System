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

  async findUserByIdWithoutPassword(userId) {
    try {
      const user = await User.findById(userId).select("-password");
      console.log("User from the db : ", user);
      return user;
    } catch (err) {
      throw err;
    }
  }

  async findUserById(userId) {
    try {
      const user = await User.findById(userId);
      console.log("User from the db : ", user);
      return user;
    } catch (err) {
      throw err;
    }
  }

  async updateUserPassword(userId, hashedPassword) {
    try {
      return await User.updateOne(
        { _id: userId },
        { $set: { password: hashedPassword } },
      );
    } catch (err) {
      throw err;
    }
  }

  async updateUser(userId, newUserData) {
    try {
      await User.updateOne(
        { _id: userId },
        {
          $set: {
            name: newUserData.name,
            email: newUserData.email,
            phone: newUserData.phone,
          },
        },
      );
    } catch (err) {
      throw err;
    }
  }
}
