import express from "express";

import {
    createInventory,
    getInventory
} from "../controllers/inventoryController.js";

import {
    verifyToken
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createInventory);

router.get("/", verifyToken, getInventory);

export default router;