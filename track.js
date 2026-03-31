const http = require('http');

const PORT = 3000;

// Global counter
let visitCount = 0;

const server = http.createServer((req, res) => {
    visitCount++; // increment on every request

    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <html>
        <head>
            <title>Visit Counter</title>
        </head>
        <body style="text-align:center; font-family:Arial;">
            <h2>👋 Welcome to the Page</h2>
            <p>You have visited this page:</p>
            <h1>${visitCount} times</h1>
        </body>
        </html>
    `);
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});