import { pool }
from "../config/postgres.js";

export async function createLayer(
    req,
    res
) {

    try {

        const {
            flockName,
            birds,
            eggs
        } = req.body;

        const result =
        await pool.query(

            `
            INSERT INTO layers
            (flock_name, birds, eggs)
            VALUES ($1, $2, $3)
            RETURNING *
            `,

            [
                flockName,
                birds,
                eggs
            ]

        );

        res.status(201).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}

export async function getLayers(
    req,
    res
) {

    try {

        const result =
        await pool.query(
            "SELECT * FROM layers"
        );

        res.json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}