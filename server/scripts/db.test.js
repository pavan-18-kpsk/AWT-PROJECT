import mongoose from "mongoose";
import { dbURL } from "../src/config/config.js";

// Development-only MongoDB Atlas CRUD connectivity test.
// Uses its own throwaway collection and cleans up after itself.
// It never touches application/user data.

const testSchema = new mongoose.Schema({
    name: String,
    value: Number,
    createdAt: { type: Date, default: Date.now },
});

const TestModel = mongoose.model("DbConnectivityTest", testSchema, "db_connectivity_test");

const run = async () => {
    if (!dbURL) {
        console.error("FAIL: MONGODB_URI is not set. Add it to server/.env.");
        process.exit(1);
    }

    let createdId = null;
    try {
        await mongoose.connect(dbURL, { serverSelectionTimeoutMS: 10000 });
        console.log("PASS: connected to MongoDB Atlas");

        const doc = await TestModel.create({ name: "__crud_test__", value: 1 });
        createdId = doc._id;
        console.log("PASS: inserted test document");

        const found = await TestModel.findById(createdId);
        if (!found) throw new Error("inserted document not found");
        console.log("PASS: retrieved test document");

        await TestModel.findByIdAndUpdate(createdId, { value: 2 });
        const updated = await TestModel.findById(createdId);
        if (updated.value !== 2) throw new Error("update did not persist");
        console.log("PASS: updated test document");

        await TestModel.findByIdAndDelete(createdId);
        createdId = null;
        console.log("PASS: deleted test document");

        console.log("ALL CRUD CHECKS PASSED");
    } catch (err) {
        console.error("FAIL:", err.message);
        // best-effort cleanup
        if (createdId) {
            await TestModel.findByIdAndDelete(createdId).catch(() => {});
        }
        process.exitCode = 1;
    } finally {
        // Only ever touch our dedicated throwaway collection — never user data.
        await TestModel.deleteMany({ name: "__crud_test__" }).catch(() => {});
        await mongoose.connection.collection("db_connectivity_test").drop().catch(() => {});
        await mongoose.disconnect();
    }
};

run();