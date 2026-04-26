import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import claimRoutes from "./routes/claimRoutes.js";
import { notFoundHandler, errorHandler, requestLogger } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

// Core middleware
app.use(cors({ origin: FRONTEND_ORIGIN, credentials: true }));
app.use(express.json());
app.use(requestLogger);

// Health endpoint
app.get("/health", (_req, res) => {
	res.json({ status: "ok", service: "Smart Insurance Claim Recommender API" });
});

// Routes
app.use("/api/claim", claimRoutes);

// 404 and error handlers
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
	console.log(`[server] Listening on port ${PORT}`);
	console.log(`[server] CORS origin: ${FRONTEND_ORIGIN}`);
});





