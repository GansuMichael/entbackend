import { pool }
from "../config/postgres.js";

export async function startTrial(
    req,
    res
) {

    try {

        const userId =
        req.user.id;

        const trialEnd =
        new Date();

        trialEnd.setDate(
            trialEnd.getDate() + 7
        );

        const result =
        await pool.query(

            `
            INSERT INTO subscriptions
            (user_id, plan, expires_at)
            VALUES ($1, $2, $3)
            RETURNING *
            `,

            [
                userId,
                "trial",
                trialEnd
            ]

        );

        res.json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}

export async function subscriptionStatus(
    req,
    res
) {

    try {

        const result =
        await pool.query(

            `
            SELECT * FROM subscriptions
            WHERE user_id = $1
            ORDER BY created_at DESC
            LIMIT 1
            `,

            [req.user.id]

        );

        res.json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}