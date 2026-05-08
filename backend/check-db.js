import mongoose from "mongoose";
import doctorModel from "./models/doctorModel.js";
import "dotenv/config";

const checkDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("DB Connected");
    const doctors = await doctorModel.find({});
    console.log("Doctors count:", doctors.length);
    console.log("Doctors:", doctors);
    process.exit();
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

checkDb();
