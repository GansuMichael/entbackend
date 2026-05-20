// ============================================
// analytics.js
// ============================================

import { pool }
from "../config/postgres.js";

export async function financialAnalytics() {

    const revenue =
    await pool.query(

        `
        SELECT SUM(amount)
        FROM payments
        WHERE status='success'
        `
    );

    const subscriptions =
    await pool.query(

        `
        SELECT COUNT(*)
        FROM subscriptions
        `
    );

    return {

        totalRevenue:
        revenue.rows[0].sum || 0,

        totalSubscriptions:
        subscriptions.rows[0].count || 0

    };

}