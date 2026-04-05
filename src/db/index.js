import mongoose from "mongoose";
import { DB_NAME } from "../constant.js";


const connectDB = async () => {
    try {
        
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        const conn = connectionInstance.connection;
        console.log("Host:", conn.host);
        console.log("Name:", conn.name);
        console.log("Port:", conn.port);
    } catch (error) {
        console.log("MONGODB connection FAILED ", error);
    }
};

export default connectDB;