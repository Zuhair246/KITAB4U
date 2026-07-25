import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();


const connectDB = async () => {
    try{
        console.log("Node:", process.version);
        console.log("URI exists:", !!process.env.MONGODB_URI);
        console.log(
        "URI:",
        process.env.MONGODB_URI?.replace(/:[^:@]+@/, ":********@")
        );
       await mongoose.connect((process.env.MONGODB_URI))
       console.log("DB Connected");
       
    }catch (error) {
        console.log(("DB Connection error:",error.message));
        process.exit(1);

    }
}

export default connectDB;