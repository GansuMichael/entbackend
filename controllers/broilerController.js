import { pool }
from "../config/postgres.js";

export async function createBroiler(
    req,
    res
) {

    try {

        const {
            batchName,
            quantity,
            mortality
        } = req.body;

        const result =
        await pool.query(

            `
            INSERT INTO broilers
            (batch_name, quantity, mortality)
            VALUES ($1, $2, $3)
            RETURNING *
            `,

            [
                batchName,
                quantity,
                mortality
            ]

        );

        res.status(201).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}

export async function getBroilers(
    req,
    res
) {

    try {

        const result =
        await pool.query(
            "SELECT * FROM broilers"
        );

        res.json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}