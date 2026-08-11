// config/db.js
// Configuration de la connexion à la base de données PostgreSQL
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    user: "adrichou",
    host: "localhost",
    database: "notes",
    password: "adrichou",
    port: 5432,
});

module.exports = pool;
