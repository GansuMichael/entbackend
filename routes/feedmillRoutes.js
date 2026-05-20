import express from "express";

import {
    createFeedFormula,
    getFeedFormulas
} from "../controllers/feedmillController.js";

import {
    verifyToken
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createFeedFormula);

router.get("/", verifyToken, getFeedFormulas);

export default router;