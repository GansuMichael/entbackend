// ============================================
// paystack.js
// ============================================

import axios from "axios";

export async function initializePaystackPayment({

    email,

    amount,

    currency = "NGN",

    metadata = {}

}) {

    try {

        const response =
        await axios.post(

            "https://api.paystack.co/transaction/initialize",

            {

                email,

                amount: amount * 100,

                currency,

                metadata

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

        return response.data.data;

    } catch (error) {

        console.error(error);

        throw new Error(
            "Paystack initialization failed"
        );

    }

}