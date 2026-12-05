
// Joshua Soriano Rosario
// IV BSIT B
// N6 - Middleware and API Testing
// December 5, 2026

const http = require("http");

// Sample student records
let students = [
    { id: 1, name: "Joshua Rosario", course: "BSIT", year: 4 },
    { id: 2, name: "Maria DB Batongbacal", course: "BSIT", year: 3 },
    { id: 3, name: "John Doe Knwot", course: "BSCS", year: 2 }
];

// Logger Middleware
// Displays the HTTP method, URL, and date/time of every request
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    next();
}

// JSON Middleware
// Sets the Content-Type header for all API responses
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");

    next();
}

// Run Middleware Functions
// Executes middleware functions one after another
function runMiddleware(req, res, middlewareList, routeHandler) {
    let index = 0;

    function next() {
        if (index < middlewareList.length) {
            const currentMiddleware = middlewareList[index];
            index++;

            currentMiddleware(req, res, next);
        } else {
            routeHandler();
        }
    }

    next();
}

// Send JSON Response
// The JSON middleware already sets the Content-Type header
function sendResponse(res, statusCode, data) {
    res.statusCode = statusCode;
    res.end(JSON.stringify(data));
}

// Read JSON Request Body
function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}

// Handle API Routes
async function handleRoutes(req, res) {

    const url = new URL(req.url, `http://${req.headers.host}`);
    const parts = url.pathname.split("/").filter(Boolean);

    // Check if the requested endpoint is valid
    if (parts[0] !== "api" || parts[1] !== "students") {
        sendResponse(res, 404, {
            message: "Endpoint not found."
        });
        return;
    }

    const studentId = parts[2] ? Number(parts[2]) : null;

    // GET - Display all students
    if (req.method === "GET" && studentId === null) {
        sendResponse(res, 200, students);

    // GET - Search student by ID
    } else if (req.method === "GET" && studentId !== null) {

        const student = students.find(item => item.id === studentId);

        if (student) {
            sendResponse(res, 200, student);
        } else {
            sendResponse(res, 404, {
                message: "Student not found."
            });
        }

    // POST - Add a new student
    } else if (req.method === "POST" && studentId === null) {

        try {
            const data = await readBody(req);

            // Validate required information
            if (!data.name || !data.course || data.year === undefined) {
                sendResponse(res, 400, {
                    message: "Name, course, and year are required."
                });
                return;
            }

            const newStudent = {
                id: students.length > 0
                    ? Math.max(...students.map(item => item.id)) + 1
                    : 1,
                name: data.name,
                course: data.course,
                year: Number(data.year)
            };

            students.push(newStudent);

            sendResponse(res, 201, newStudent);

        } catch (error) {
            sendResponse(res, 400, {
                message: "Invalid JSON body."
            });
        }

    // PUT - Update an existing student
    } else if (req.method === "PUT" && studentId !== null) {

        const student = students.find(item => item.id === studentId);

        if (!student) {
            sendResponse(res, 404, {
                message: "Student not found."
            });
            return;
        }

        try {
            const data = await readBody(req);

            student.name = data.name || student.name;
            student.course = data.course || student.course;

            if (data.year !== undefined) {
                student.year = Number(data.year);
            }

            sendResponse(res, 200, student);

        } catch (error) {
            sendResponse(res, 400, {
                message: "Invalid JSON body."
            });
        }

    // DELETE - Remove a student
    } else if (req.method === "DELETE" && studentId !== null) {

        const index = students.findIndex(item => item.id === studentId);

        if (index === -1) {
            sendResponse(res, 404, {
                message: "Student not found."
            });
            return;
        }

        const deletedStudent = students.splice(index, 1)[0];

        sendResponse(res, 200, {
            message: "Student deleted successfully.",
            student: deletedStudent
        });

    } else {
        sendResponse(res, 404, {
            message: "Endpoint not found."
        });
    }
}

// Create HTTP Server
// Middleware runs before the API route handler
const server = http.createServer((req, res) => {

    runMiddleware(req, res, [
        loggerMiddleware,
        jsonMiddleware
    ], () => {
        handleRoutes(req, res);
    });

});

// Server Port
const PORT = 8002;

// Start the Server
server.listen(PORT, () => {
    console.log(`N6 Student API running at http://localhost:${PORT}`);
});
