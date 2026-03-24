import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
const URL = process.env.MONGODB_URL;
console.log("in connnection mongo ulr",URL);


export default async function getMongooseConnection() {
    try{
        await mongoose.connect(URL);
        console.log("Ganpati Bappa Morya..❤️🙏");
    } catch(err) {
        throw err;
    }
}