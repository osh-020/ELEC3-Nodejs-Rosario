**Name:** Joshua Soriano Rosario  
**Section:** IV-BSIT-B  
**Course Code:** ELEC 3  
**Title:** Node.js Programming Activities

## SET-1 Node.js Activities
 
1. **N1 – npm and package.json**
   - Initializes a Node.js project, installs npm packages, and runs the program using npm scripts.
   - Folder: [Open N1 Folder](set1/n1-setup/)

2. **N2 – Modular Calculator**
   - Performs addition, subtraction, multiplication, division, and average using custom modules.
   - Folder: [Open N2 Folder](set1/n2-calculator/)

3. **N3 – File Manager with fs and path**
   - Creates, reads, updates, deletes, and lists text files using the built-in `fs` and `path` modules.
   - Folder: [Open N3 Folder](set1/n3-file-manager/)

## How to Run

Run each activity from the repository root directory.

### N1 – npm and package.json
 cd set1/n1-setup
npm install
npm start
 

### N2 – Modular Calculator 
cd set1/n2-calculator

node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 12 8
node index.js divide 12 0
node index.js power 12 8
 

### N3 – File Manager
 
cd set1/n3-file-manager
node index.js create notes.txt "Hello World"
node index.js read notes.txt
node index.js update notes.txt "! Hello Universe!"
node index.js list
node index.js delete notes.txt
 
## Screenshots

### N1 – npm and package.json

**Node.js and npm Version**

![Node and npm Version](set1/n1-setup/screenshots/node%20and%20npm%20version.png)

**Version Check**

![Version Check](set1/n1-setup/screenshots/npm%20start.png)

**Finished package.json**

![Finished Package JSON](set1/n1-setup/screenshots/finished_package-json.png)

### N2 – Modular Calculator

![N2 Calculator Output](set1/n2-calculator/screenshots/n2-calculator_output.png)

### N3 – File Manager with fs and path

**Create File**

![Create File](set1/n3-file-manager/screenshots/create_file_output.png)

**Read File**

![Read File](set1/n3-file-manager/screenshots/read_file_output.png)

**Update File**

![Update File](set1/n3-file-manager/screenshots/update_file_outpuy.png)

**List Files, Delete File, and Error Handling**

![List and Delete Files](set1/n3-file-manager/screenshots/check_file_list_%26delete_file_%26_handling_errors_properly_output.png)
 
# SET 2 – Node.js Activities

## N4 – Basic HTTP Server

A basic HTTP server developed using Node.js's built-in `http` module. It handles different URL requests and returns appropriate responses for the Home, About, Contact, and 404 pages.

**Folder:** [`set2/n4-server/`](set2/n4-server/)

### How to Run

```bash
cd set2/n4-server
npm start
```

**Server URL:** `http://localhost:8000`

### Screenshot

**Browser Screenshots of All Three Pages and the 404 Page**

![N4 Browser Screenshots](set2/n4-server/screenshots/Browser-screenshots-of-all-three-pages-and-the-404-page-with-the-address-bar-visible.png)

---

## N5 – REST-style API

A Student REST API developed using Node.js's built-in `http` module. It performs CRUD operations using HTTP methods and stores student records in an array without requiring a database.

**Folder:** [`set2/n5-api/`](set2/n5-api/)

### How to Run

```bash
cd set2/n5-api
npm start
```

**API Base URL:** `http://localhost:8001`

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update an existing student |
| DELETE | `/api/students/:id` | Delete a student |

### Example JSON Request Body

```json
{
    "name": "Joshua Deifu",
    "course": "BSIT",
    "year": 4
}
```

**API Testing:** Postman

*Screenshots of the five API endpoint tests will be added here.*

---

## N6 – Middleware and API Testing

An enhanced version of the N5 Student REST API that implements custom middleware for request logging and JSON response headers.

**Folder:** [`set2/n6-middleware/`](set2/n6-middleware/)

### How to Run

```bash
cd set2/n6-middleware
npm start
```

**API Base URL:** `http://localhost:8002`

### Middleware Implemented

- **Logger Middleware:** Records the HTTP method, requested URL, and date/time of every incoming request in the terminal.
- **JSON Middleware:** Automatically sets the `Content-Type: application/json` header for API responses.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update an existing student |
| DELETE | `/api/students/:id` | Delete a student |

### Screenshots

**1. GET – Retrieve All Students with Terminal Logger Output**

![N6 Get All Students](set2/n6-middleware/screenshots/get%20all%20student%20with%20terminal%20logger%20output.png)

**2. GET – Retrieve Student by ID with Terminal Logger Output**

![N6 Get Student by ID](set2/n6-middleware/screenshots/get%20student%20by%20id%20wth%20terminal%20logger%20output.png)

**3. POST – Add Student with Terminal Logger**

![N6 Add Student](set2/n6-middleware/screenshots/post%20or%20add%20student%20with%20terminal%20logger.png)

**4. PUT – Update Student by ID**

![N6 Update Student](set2/n6-middleware/screenshots/update%20studenyt%20by%20id.png)

**5. DELETE – Delete Student by ID**

![N6 Delete Student](set2/n6-middleware/screenshots/Delet%20Student%20by%20id.png)
 
