const http = require('http');
const url = require('url');

const PORT = 3000;

const server = http.createServer((req, res) => {
    const query = url.parse(req.url, true).query;
    const num = parseInt(query.num);

    res.writeHead(200, { 'Content-Type': 'text/html' });

    if (!num) {
        res.end(`
            <h2>⚠️ Invalid Input</h2>
            <p>Usage: ?num=5</p>
            <p>Example: http://localhost:${PORT}/?num=7</p>
        `);
        return;
    }

    let table = `<h2>Multiplication Table for ${num}</h2><ul>`;

    for (let i = 1; i <= 10; i++) {
        table += `<li>${num} × ${i} = ${num * i}</li>`;
    }

    table += `</ul>`;

    res.end(`
        <html>
        <head>
            <title>Math Table</title>
        </head>
        <body style="text-align:center; font-family:Arial;">
            ${table}
        </body>
        </html>
    `);
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});