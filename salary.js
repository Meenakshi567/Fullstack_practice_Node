const http = require('http');
const url = require('url');
const querystring = require('querystring');

const PORT = 3000;

// Salary Calculation Function
function generateSalary(name, basic) {
    const hra = basic * 0.2;
    const da = basic * 0.1;
    const gross = basic + hra + da;

    return `
        <h2>💼 Salary Slip</h2>
        <p><b>Employee Name:</b> ${name}</p>
        <p><b>Basic Pay:</b> ₹${basic}</p>
        <p><b>HRA (20%):</b> ₹${hra}</p>
        <p><b>DA (10%):</b> ₹${da}</p>
        <h3>Gross Salary: ₹${gross}</h3>
    `;
}

const server = http.createServer((req, res) => {

    // ----------- GET METHOD -----------
    if (req.method === 'GET') {
        const parsedUrl = url.parse(req.url, true);

        // Show form
        if (parsedUrl.pathname === '/') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <h2>Enter Employee Details</h2>

                <h3>GET Method</h3>
                <form method="GET" action="/getSalary">
                    Name: <input type="text" name="name" required><br><br>
                    Basic Pay: <input type="number" name="basic" required><br><br>
                    <button type="submit">Generate (GET)</button>
                </form>

                <h3>POST Method</h3>
                <form method="POST" action="/postSalary">
                    Name: <input type="text" name="name" required><br><br>
                    Basic Pay: <input type="number" name="basic" required><br><br>
                    <button type="submit">Generate (POST)</button>
                </form>
            `);
        }

        // Handle GET submission
        else if (parsedUrl.pathname === '/getSalary') {
            const { name, basic } = parsedUrl.query;

            const result = generateSalary(name, parseFloat(basic));

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(result);
        }
    }

    // ----------- POST METHOD -----------
    else if (req.method === 'POST') {
        if (req.url === '/postSalary') {
            let body = '';

            req.on('data', chunk => {
                body += chunk;
            });

            req.on('end', () => {
                const data = querystring.parse(body);
                const name = data.name;
                const basic = parseFloat(data.basic);

                const result = generateSalary(name, basic);

                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(result);
            });
        }
    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});