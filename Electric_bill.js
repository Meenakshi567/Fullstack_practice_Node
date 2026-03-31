const http = require('http');
const url = require('url');

const PORT = 5080;

function calculateBill(units) {
    let amount = 0;

    if (units <= 100) {
        amount = units * 1.5;
    } else if (units <= 200) {
        amount = (100 * 1.5) + ((units - 100) * 2.5);
    } else {
        amount = (100 * 1.5) + (100 * 2.5) + ((units - 200) * 4);
    }

    return amount;
}

const server = http.createServer((req, res) => {
    const queryObject = url.parse(req.url, true).query;
    const units = parseInt(queryObject.units);

    res.writeHead(200, { 'Content-Type': 'text/html' });

    if (!units || units < 0) {
        res.end(`
            <h2>⚠️ Invalid Input</h2>
            <p>Please provide valid units in URL.</p>
            <p>Example: <b>http://localhost:${PORT}/?units=150</b></p>
        `);
        return;
    }

    const totalBill = calculateBill(units);

    res.end(`
        <html>
        <head>
            <title>Electricity Bill</title>
            <style>
                body { font-family: Arial; text-align: center; margin-top: 50px; }
                .box { border: 2px solid #333; padding: 20px; display: inline-block; }
            </style>
        </head>
        <body>
            <div class="box">
                <h2> Electricity Bill</h2>
                <p><b>Units Consumed:</b> ${units}</p>
                <p><b>Total Amount:</b> ₹${totalBill.toFixed(2)}</p>
            </div>
        </body>
        </html>
    `);
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});