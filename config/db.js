import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Mongo DB Connected:${conn.connection.host}`);
  } catch (error) {
    console.log(`Errror Found:${error.message}`);
    process.exit(1);
  }
};
export default connectDB;
