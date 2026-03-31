const http = require('http');
const url = require('url');

const PORT = 3000;

const server = http.createServer((req, res) => {
    const query = url.parse(req.url, true).query;

    const num1 = parseFloat(query.num1);
    const num2 = parseFloat(query.num2);
    const op = query.op;

    let result;

    if (!num1 || !num2 || !op) {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h2>⚠️ Invalid Input</h2>
            <p>Usage: ?num1=10&num2=5&op=add</p>
        `);
        return;
    }

    switch (op) {
        case 'add':
            result = num1 + num2;
            break;
        case 'sub':
            result = num1 - num2;
            break;
        case 'mul':
            result = num1 * num2;
            break;
        case 'div':
            result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
            break;
        default:
            result = "Invalid Operation";
    }

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
        <html>
        <head>
            <title>Simple Calculator</title>
        </head>
        <body style="text-align:center; font-family:Arial;">
            <h2>Simple Calculator</h2>
            <p><b>Number 1:</b> ${num1}</p>
            <p><b>Number 2:</b> ${num2}</p>
            <p><b>Operation:</b> ${op}</p>
            <h3>Result: ${result}</h3>
        </body>
        </html>
    `);
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});