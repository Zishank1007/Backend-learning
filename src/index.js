
import express from "express";
import connectDB from "./db/index.js";

const app = express();

const PORT = process.env.PORT || 8000;

const startServer = async () => {
    try {
        // Connect MongoDB first
        await connectDB();

        // Start Express server
        const server = app.listen(PORT, () => {
            console.log(`App is listening on port ${PORT}`);
        });

        server.on("error", (error) => {
            console.error("Server error:", error);
        });

    } catch (error) {
        console.error("ERROR:", error);
        process.exit(1);
    }
};

startServer();
