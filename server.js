const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic calculator operations
app.get('/api/health', (req, res) => {
    res.json({ status: 'Calculator API is running!', version: '1.0.0' });
});

app.post('/api/add', (req, res) => {
    const { num1, num2 } = req.body;
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return res.status(400).json({ error: 'Both numbers are required' });
    }
    const result = num1 + num2;
    res.json({ operation: 'addition', num1, num2, result });
});

app.post('/api/subtract', (req, res) => {
    const { num1, num2 } = req.body;
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return res.status(400).json({ error: 'Both numbers are required' });
    }
    const result = num1 - num2;
    res.json({ operation: 'subtraction', num1, num2, result });
});

app.post('/api/multiply', (req, res) => {
    const { num1, num2 } = req.body;
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return res.status(400).json({ error: 'Both numbers are required' });
    }
    const result = num1 * num2;
    res.json({ operation: 'multiplication', num1, num2, result });
});

app.post('/api/divide', (req, res) => {
    const { num1, num2 } = req.body;
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return res.status(400).json({ error: 'Both numbers are required' });
    }
    if (num2 === 0) {
        return res.status(400).json({ error: 'Cannot divide by zero' });
    }
    const result = num1 / num2;
    res.json({ operation: 'division', num1, num2, result });
});

// Advanced operations
app.post('/api/power', (req, res) => {
    const { base, exponent } = req.body;
    if (typeof base !== 'number' || typeof exponent !== 'number') {
        return res.status(400).json({ error: 'Both base and exponent are required' });
    }
    const result = Math.pow(base, exponent);
    res.json({ operation: 'power', base, exponent, result });
});


app.post('/api/square-root', (req, res) => {
    const { number } = req.body;
    if (typeof number !== 'number') {
        return res.status(400).json({ error: 'Number is required' });
    }
    if (number < 0) {
        return res.status(400).json({ error: 'Cannot calculate square root of negative number' });
    }
    const result = Math.sqrt(number);
    res.json({ operation: 'square-root', number, result });
});

/*
app.post('/api/factorial', (req, res) => {
    const { number } = req.body;
    if (typeof number !== 'number') {
        return res.status(400).json({ error: 'Number is required' });
    }
    if (number < 0 || !Number.isInteger(number)) {
        return res.status(400).json({ error: 'Number must be a non-negative integer' });
    }
    let result = 1;
    for (let i = 2; i <= number; i++) {
        result *= i;
    }
    res.json({ operation: 'factorial', number, result });
});
*/

app.listen(PORT, () => {
    console.log(`Calculator API running on http://localhost:${PORT}`);
});