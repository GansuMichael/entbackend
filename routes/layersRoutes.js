import express from "express";

import {
    createLayer,
    getLayers
} from "../controllers/layersController.js";

import {
    verifyToken
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createLayer);

router.get("/", verifyToken, getLayers);

export default router;