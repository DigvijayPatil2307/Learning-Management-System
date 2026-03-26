import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import getMongooseConnection from "./config/mongooseConnection.js";
import authMiddleware from "./middlewares/authMiddleware.js";
import { router as userRouter } from "./features/user/user.routes.js";
export const server = express();


console.log("Inside the index.js")

server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(cookieParser());
server.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
// server.use(cors());

server.use("/api/user", userRouter);

server.get("/", (req, res) => {
  res.send({ name: "Digu" });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`Server listen on port ${PORT}`);
  getMongooseConnection();
});
