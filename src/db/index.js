import mongoose from "mongoose";

function connectDb() {
    try{
        mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log(" MongoDB connected successfully");
        })
    }catch (error) {
        console.log("MongoDB connection error", error);
    }
}

export default connectDb;