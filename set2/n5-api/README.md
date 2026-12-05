
# N5 - Student REST API

**Name:** Joshua Soriano Rosario  
**Section:** IV BSIT B  
**Activity:** N5 - REST-style API

## Description

This project is a simple Student REST API built using Node.js and the built-in HTTP module. It allows users to retrieve, add, update, and delete student records. The student records are stored in an array, so no database is required.

## How to Run

1. Open the terminal inside the n5-api folder.
2. Run the following command:

```bash
npm start
```

3. The API will run at:
for this I USED postman

## URL
`http://localhost:8001`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update student information |
| DELETE | `/api/students/:id` | Delete a student |

## Example JSON Request Body

```json
{
    "name": "Joshua Deifu",
    "course": "BSIT",
    "year": 4
}
```

