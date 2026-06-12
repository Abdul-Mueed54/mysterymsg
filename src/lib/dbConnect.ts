import { error } from "console";
import mongoose from "mongoose";

type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

async function dbConnect(): Promise<void> {
  if (connection.isConnected) {
    console.log("Already Connected to DataBase");
    return;
  }

  try {
    const db = await mongoose.connect(process.env.MONGODB_URI || "", {});
    connection.isConnected = db.connections[0].readyState;
    console.log(db);
    console.log(db.connections);
    console.log("DB Connected Successflly");
  } catch {
    console.log("DB Connection Failed", error);
    process.exit(1);
  }
}

export default dbConnect;
