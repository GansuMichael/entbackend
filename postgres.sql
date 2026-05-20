CREATE TABLE users (

    id SERIAL PRIMARY KEY,

    name VARCHAR(100),

    email VARCHAR(100) UNIQUE,

    password TEXT,

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE broilers (

    id SERIAL PRIMARY KEY,

    batch_name VARCHAR(100),

    quantity INTEGER,

    mortality INTEGER,

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE layers (

    id SERIAL PRIMARY KEY,

    flock_name VARCHAR(100),

    birds INTEGER,

    eggs INTEGER,

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE inventory (

    id SERIAL PRIMARY KEY,

    item_name VARCHAR(100),

    quantity INTEGER,

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE feedmill (

    id SERIAL PRIMARY KEY,

    formula_name VARCHAR(100),

    ingredient VARCHAR(100),

    quantity NUMERIC,

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE subscriptions (

    id SERIAL PRIMARY KEY,

    user_id INTEGER REFERENCES users(id),

    plan VARCHAR(50),

    expires_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE payments (

    id SERIAL PRIMARY KEY,

    email VARCHAR(255),

    amount NUMERIC,

    reference VARCHAR(255),

    status VARCHAR(50),

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE wallets (

    id SERIAL PRIMARY KEY,

    user_id INTEGER REFERENCES users(id),

    balance NUMERIC DEFAULT 0,

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE affiliates (

    id SERIAL PRIMARY KEY,

    user_id INTEGER REFERENCES users(id),

    referral_code VARCHAR(100),

    commission NUMERIC DEFAULT 0,

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE invoices (

    id SERIAL PRIMARY KEY,

    invoice_number VARCHAR(100),

    customer_email VARCHAR(255),

    amount NUMERIC,

    vat NUMERIC,

    total NUMERIC,

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE receipts (

    id SERIAL PRIMARY KEY,

    receipt_number VARCHAR(100),

    payment_reference VARCHAR(255),

    amount NUMERIC,

    created_at TIMESTAMP DEFAULT NOW()

);