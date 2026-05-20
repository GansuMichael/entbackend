// ============================================
// broilerRoutes.js
// ============================================

import express from "express";

import {
    createBroiler,
    getBroilers
} from "../controllers/broilerController.js";

import {
    verifyToken
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    verifyToken,
    createBroiler
);

router.get(
    "/",
    verifyToken,
    getBroilers
);

export default router;