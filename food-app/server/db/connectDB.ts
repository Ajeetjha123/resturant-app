import mongoose from "mongoose";

const connectDB: () => Promise<void> = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI!);
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.log(`Error while connecting to DB: ${error}`);
    process.exit(1);
  }
};

export default connectDB;
