const http = require('http');
const url = require('url');

const PORT = 3000;

function calculateGrade(mark) {
    if (mark >= 90) return 'A';
    else if (mark >= 75) return 'B';
    else if (mark >= 50) return 'C';
    else return 'F';
}

const server = http.createServer((req, res) => {
    const query = url.parse(req.url, true).query;

    const name = query.name;
    const mark = parseInt(query.mark);

    res.writeHead(200, { 'Content-Type': 'text/html' });

    if (!name || isNaN(mark)) {
        res.end(`
            <h2>⚠️ Invalid Input</h2>
            <p>Usage: ?name=Meena&mark=85</p>
        `);
        return;
    }

    const grade = calculateGrade(mark);

    res.end(`
        <html>
        <head>
            <title>Student Grade</title>
        </head>
        <body style="text-align:center; font-family:Arial;">
            <h2>📘 Student Grade Calculation</h2>
            <p><b>Name:</b> ${name}</p>
            <p><b>Marks:</b> ${mark}</p>
            <h3>Grade: ${grade}</h3>
        </body>
        </html>
    `);
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});