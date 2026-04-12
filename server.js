const express = require('express');
const { Pool, Client } = require('pg');

const app = express();

const pool = new Pool({
    user: 'myuser',
    host: 'localhost',
    database: 'mydb',
    password: 'mypassword',
    port: 5432,
    max: 10, // IMPORTANT: pool size
});

// get user API with pool
app.get('/users-pool', async (req, res) => {
    try {
        console.log("api called ....")
        const result = await pool.query('SELECT pg_sleep(0.1), * FROM users LIMIT 5');
        console.log("api end ....")
        res.json(result.rows);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// get user API without pool
app.get('/users-client', async (req, res) => {
    console.log("api called ....")
    const client = new Client({
        user: 'myuser',
        host: 'localhost',
        database: 'mydb',
        password: 'mypassword',
        port: 5432,
    });

    await client.connect();

    const result = await client.query('SELECT pg_sleep(0.1), * FROM users LIMIT 5');

    await client.end();
    console.log("api end ....")

    res.json(result.rows);
});


app.listen(3000, () => {
    console.log('Server running on port 3000');
});