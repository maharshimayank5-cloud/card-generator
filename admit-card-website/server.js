const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const STUDENTS_PATH = path.join(__dirname, 'students.json');
const PUBLIC_DIR = path.join(__dirname, 'public');

// Middleware to parse JSON bodies and serve static files
app.use(express.json({ limit: '100kb' }));
app.use(express.static(PUBLIC_DIR));

function loadStudents() {
    const rawData = fs.readFileSync(STUDENTS_PATH, 'utf-8');
    return JSON.parse(rawData);
}

app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.get('/', (_req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

// API Endpoint to fetch student data
app.post('/api/get-admit-card', (req, res) => {
    const { name, dob } = req.body;

    if (!name || !dob) {
        return res.status(400).json({ error: 'Name and Date of Birth are required.' });
    }

    try {
        // Read JSON dynamically so updates to the file reflect immediately
        const students = loadStudents();

        // Case-insensitive search
        const student = students.find(s =>
            s.name.toLowerCase() === name.toLowerCase().trim() &&
            s.dob === dob.trim()
        );

        if (student) {
            res.json(student);
        } else {
            res.status(404).json({ error: 'Student not found. Please verify your Name and DOB.' });
        }
    } catch (error) {
        console.error('Database Error:', error);
        res.status(500).json({ error: 'Internal server error while fetching data.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
