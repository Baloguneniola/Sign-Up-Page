const mysql = require('mysql2');
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.post('/sign-in', (req, res) => {
    try {
        const { firstname, lastname, email, password, confirmpassword } = req.body;

        if (!firstname || !lastname || !email || !password || !confirmpassword) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        if (password !== confirmpassword) {
            return res.status(400).json({ message: 'Passwords do not match' });
        }

        // Check if email already exists
        const checkEmailSql = "SELECT * FROM users WHERE email = ?";
        
        db.query(checkEmailSql, [email], (err, results) => {
            if (err) {
                return res.status(500).json({ message: 'Database error', error: err });
            }
            
            if (results.length > 0) {
                return res.status(400).json({ message: 'The gmail has been used before' });
            }
            
            const sql =
                "INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)";

            db.query(sql, [firstname, lastname, email, password], (err, result) => {
                if (err) {
                    return res.status(500).json({ message: 'Database error', error: err });
                }

                res.status(201).json({
                    message: 'User successfully registered',
                    userId: result.insertId
                });
            });
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});


app.post('/login', (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password required' });
        }

        const sql = "SELECT * FROM users WHERE email = ?";

        db.query(sql, [email], (err, results) => {
            if (err) {
                return res.status(500).json({ message: 'Database error', error: err });
            }

            if (results.length === 0) {
                return res.status(404).json({ message: 'User not found' });
            }

            const user = results[0];

            if (password !== user.password) {
                return res.status(401).json({ message: 'Invalid password' });
            }

            res.json({
                message: 'Login successful',
                user: {
                    firstname: user.first_name,
                    lastname: user.last_name,
                    email: user.email
                }
            });
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

app.listen(5000, () => {
    console.log('Server running on port 5000');
});
