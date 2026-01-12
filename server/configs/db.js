import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => {
      console.log('Mongoose connected to DB Cluster');
    });
    await mongoose.connect(`${process.env.MONGODB_URI}/chatbot`);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error(error.message);
  }
};

export default connectDB;