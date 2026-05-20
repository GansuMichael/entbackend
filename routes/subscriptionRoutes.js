import express from "express";

import {
    startTrial,
    subscriptionStatus
} from "../controllers/subscriptionController.js";

import {
    verifyToken
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/trial",
    verifyToken,
    startTrial
);

router.get(
    "/status",
    verifyToken,
    subscriptionStatus
);

export default router;