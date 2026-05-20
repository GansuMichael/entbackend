// ============================================
// paymentController.js
// ============================================

import axios from "axios";

import { pool }
from "../config/postgres.js";

// ============================================
// PLAN PRICES
// ============================================

const plans = {

    basic: 10,

    pro: 30,

    enterprise: 100

};

// ============================================
// CREATE PAYMENT
// ============================================

export async function createPayment(
    req,
    res
) {

    try {

        const {

            name,

            email,

            plan

        } = req.body;

        const amount =
        plans[plan];

        // PAYSTACK REQUEST

        const response =
        await axios.post(

            "https://api.paystack.co/transaction/initialize",

            {

                email,

                amount: amount * 100,

                metadata: {

                    name,

                    plan

                }

            },

            {

                headers: {

                    Authorization:
                    `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,

                    "Content-Type":
                    "application/json"

                }

            }

        );

        res.json({

            paymentUrl:
            response.data.data.authorization_url

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message:
            "Payment initialization failed"

        });

    }

}

// ============================================
// VERIFY PAYMENT
// ============================================

export async function verifyPayment(
    req,
    res
) {

    try {

        const reference =
        req.params.reference;

        const response =
        await axios.get(

            `https://api.paystack.co/transaction/verify/${reference}`,

            {

                headers: {

                    Authorization:
                    `Bearer ${process.env.PAYSTACK_SECRET_KEY}`

                }

            }

        );

        const payment =
        response.data.data;

        // SAVE PAYMENT TO DATABASE

        await pool.query(

            `
            INSERT INTO payments
            (
                email,
                amount,
                reference,
                status
            )
            VALUES ($1, $2, $3, $4)
            `,

            [

                payment.customer.email,

                payment.amount / 100,

                payment.reference,

                payment.status

            ]

        );

        // REDIRECT USER

        res.redirect(
            `${process.env.FRONTEND_URL}/payment-success.html`
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message:
            "Payment verification failed"

        });

    }

}