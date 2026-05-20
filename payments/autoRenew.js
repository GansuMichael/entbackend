// ============================================
// autoRenew.js
// ============================================

import { pool }
from "../config/postgres.js";

export async function autoRenewSubscriptions() {

    try {

        const expiring =
        await pool.query(

            `
            SELECT * FROM subscriptions
            WHERE expires_at <= NOW()
            `
        );

        for (const sub of expiring.rows) {

            console.log(
                "Auto renewing:",
                sub.user_id
            );

        }

    } catch (error) {

        console.error(error);

    }

}