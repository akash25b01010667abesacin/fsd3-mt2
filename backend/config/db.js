import mongoose from "mongoose";

export async function connectDatabase() {
  const uri =
    process.env.MONGODB_URI || process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
  await mongoose.connect(uri, { dbName: "CampusLostFoundDB" });
  console.log("Connected to MongoDB: CampusLostFoundDB");
}
