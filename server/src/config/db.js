import mongoose from "mongoose";

import { dbURL } from "./config.js";

// Fail fast if the connection string is missing.
if (!dbURL) {
    console.error(
        "FATAL: No MongoDB connection string provided. " +
        "Set MONGODB_URI in your .env file (see .env.example)."
    );
    process.exit(1);
}

mongoose.connection.on("connected", () => {
    console.log("MongoDB connected");
});

mongoose.connection.on("error", (err) => {
    // Never log the connection string / credentials.
    console.error("MongoDB connection error:", err.message);
});

mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected");
});

const connectDB = async () => {
    try {
        await mongoose.connect(dbURL, {
            serverSelectionTimeoutMS: 10000,
        });
        return mongoose.connection;
    } catch (err) {
        console.error("Error connecting to database:", err.message);
        throw err;
    }
};

export default connectDB;