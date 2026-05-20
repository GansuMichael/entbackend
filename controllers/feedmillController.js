import { pool }
from "../config/postgres.js";

export async function createFeedFormula(
    req,
    res
) {

    try {

        const {
            formulaName,
            ingredient,
            quantity
        } = req.body;

        const result =
        await pool.query(

            `
            INSERT INTO feedmill
            (formula_name, ingredient, quantity)
            VALUES ($1, $2, $3)
            RETURNING *
            `,

            [
                formulaName,
                ingredient,
                quantity
            ]

        );

        res.status(201).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}

export async function getFeedFormulas(
    req,
    res
) {

    try {

        const result =
        await pool.query(
            "SELECT * FROM feedmill"
        );

        res.json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}