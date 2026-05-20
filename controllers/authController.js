// ============================================
// authController.js
// ============================================

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

import { pool }
from "../config/postgres.js";

// ============================================
// REGISTER
// ============================================

export async function register(
    req,
    res
) {

    try {

        const {
            name,
            email,
            password
        } = req.body;

        const hashedPassword =
        await bcrypt.hash(password, 10);

        const result =
        await pool.query(

            `
            INSERT INTO users
            (name, email, password)
            VALUES ($1, $2, $3)
            RETURNING *
            `,

            [
                name,
                email,
                hashedPassword
            ]

        );

        res.status(201).json({

            success: true,

            user: result.rows[0]

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}

// ============================================
// LOGIN
// ============================================

export async function login(
    req,
    res
) {

    try {

        const {
            email,
            password
        } = req.body;

        const result =
        await pool.query(

            `
            SELECT * FROM users
            WHERE email = $1
            `,

            [email]

        );

        if (result.rows.length === 0) {

            return res.status(400).json({
                message: "User not found"
            });

        }

        const user = result.rows[0];

        const validPassword =
        await bcrypt.compare(
            password,
            user.password
        );

        if (!validPassword) {

            return res.status(400).json({
                message:
                "Invalid password"
            });

        }

        const token =
        jwt.sign(

            {
                id: user.id,
                email: user.email
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }

        );

        res.json({

            success: true,

            token,

            user

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}