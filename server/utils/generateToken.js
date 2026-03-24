import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();

export const generateToken = (user) => {
  const token = jwt.sign({ userId: user._id }, process.env.SECRETE_KEY, {
    expiresIn: "1d",
  });
  return token;
};
