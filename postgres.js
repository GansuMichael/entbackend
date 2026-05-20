// ============================================
// postgres.js
// PostgreSQL Database Connection
// ============================================

import pkg from "pg";

const { Pool } = pkg;

export const pool = new Pool({

    user: "postgres",

    host: "localhost",

    database: "poultry_intelligence",

    password: "YOUR_PASSWORD",

    port: 5432

});

pool.on("connect", () => {

    console.log("PostgreSQL Connected");

});

pool.on("error", (err) => {

    console.error("Database Error", err);

});