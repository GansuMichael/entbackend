// ============================================
// server.js
// Poultry Intelligence Backend Server
// ============================================

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import broilerRoutes from "./routes/broilerRoutes.js";
import layersRoutes from "./routes/layersRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";
import feedmillRoutes from "./routes/feedmillRoutes.js";
import subscriptionRoutes from "./routes/subscriptionRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

dotenv.config();

const app = express();

// ============================================
// MIDDLEWARE
// ============================================

app.use(cors());

app.use(express.json());

// ============================================
// ROUTES
// ============================================

app.use("/api/auth", authRoutes);

app.use("/api/broiler", broilerRoutes);

app.use("/api/layers", layersRoutes);

app.use("/api/inventory", inventoryRoutes);

app.use("/api/feedmill", feedmillRoutes);

app.use("/api/subscription", subscriptionRoutes);

app.use("/api/payment", paymentRoutes);

// ============================================
// HEALTH CHECK
// ============================================

app.get("/", (req, res) => {

    res.json({
        message:
        "Poultry Intelligence Backend Running"
    });

});

// ============================================
// SERVER
// ============================================

const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});