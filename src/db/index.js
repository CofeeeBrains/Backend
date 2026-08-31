import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";;





export const connectDB = async () =>{
    try {
        const connectioninstance = await mongoose.connect(`${process.env.MongoDB_URI}/${DB_NAME}`)
        console.log(`Mongodb Connected ! DB Host : ${connectioninstance.connection.host}`);
        
    } catch (error) {
        console.log("MongoDB connection error", error)
        process.exit(1)
    }
}

 