const mysql = require('mysql2');
require('dotenv').config();

const config = mysql.createConnection({
    host: process.env.db_host,
    user: process.env.db_user,
    password: process.env.db_password,
    database: process.env.db_name,
    port: parseInt(process.env.port),
    options: {
        encrypt: true,
        enableArithAbort: true
    }
});

config.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the database successfully!');
});

module.exports = config;