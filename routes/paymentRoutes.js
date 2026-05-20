// ============================================
// paymentRoutes.js
// ============================================

import express from "express";

import {

    createPayment,

    verifyPayment

} from "../controllers/paymentController.js";

import {

    verifyToken

} from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE PAYMENT

router.post(

    "/create-payment",

    verifyToken,

    createPayment

);

// VERIFY PAYMENT

router.get(

    "/verify/:reference",

    verifyPayment

);

export default router;