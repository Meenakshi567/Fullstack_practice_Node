const http = require('http');
const url = require('url');
const fs = require('fs');
const userModule = require('./userModule');

const PORT = 3000;

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    // Serve form page
    if (parsedUrl.pathname === '/') {
        fs.readFile('form.html', (err, data) => {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.write(data);
            res.end();
        });
    }

    // Handle form submission
    else if (parsedUrl.pathname === '/submit') {
        const { firstname, lastname, phone, email } = parsedUrl.query;

        const resultHTML = userModule.formatUserDetails(
            firstname,
            lastname,
            phone,
            email
        );

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <html>
            <body>
                ${resultHTML}
                <br><br>
                <a href="/">Go Back</a>
            </body>
            </html>
        `);
    }

    // Handle unknown routes
    else {
        res.writeHead(404);
        res.end("Page Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});