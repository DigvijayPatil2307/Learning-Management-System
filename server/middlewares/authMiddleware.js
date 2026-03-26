import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export default function authMiddleware(req, res, next) {
  console.log("inside the auth middleware");
  const token = req.cookies.token;
  console.log("token : ", token);
  if (!token) {
    return res.status(401).send("Unauthorized");
  }

  try {
    const payload = jwt.verify(token, process.env.SECRETE_KEY);
    req.userId = payload.userId;
    console.log("IN auth middlware payload is : ", payload);
  } catch (err) {
    return res.status(401).send("Unauthorized");
  }
  next();
}
