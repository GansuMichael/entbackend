import { pool }
from "../config/postgres.js";

export async function createInventory(
    req,
    res
) {

    try {

        const {
            itemName,
            quantity
        } = req.body;

        const result =
        await pool.query(

            `
            INSERT INTO inventory
            (item_name, quantity)
            VALUES ($1, $2)
            RETURNING *
            `,

            [
                itemName,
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

export async function getInventory(
    req,
    res
) {

    try {

        const result =
        await pool.query(
            "SELECT * FROM inventory"
        );

        res.json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}