// Joshua Soriano Rosario
// IV BSIT B
// N4 
// December 5, 2026

const http = require("http");

// Create the server
const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Welcome to My Home Page!</h1><p>Name: Joshua Soriano Rosario</p><p>Section: IV BSIT B</p>");

    } else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>About Me</h1><p>I am an Information Technology student who enjoys learning programming and web development.</p>");

    } else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Contact</h1><p>Thank you for visiting my website!</p><p>You may contact me through my school email.</p>");

    } else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page not found</h1>");
    }
});

const PORT = 8000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
