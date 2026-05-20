// ============================================
// reconciliation.js
// ============================================

import { pool }
from "../config/postgres.js";

export async function reconcilePayments() {

    try {

        const pending =
        await pool.query(

            `
            SELECT * FROM payments
            WHERE status = 'pending'
            `
        );

        for (const payment of pending.rows) {

            console.log(
                "Reconciling:",
                payment.reference
            );

        }

    } catch (error) {

        console.error(error);

    }

}