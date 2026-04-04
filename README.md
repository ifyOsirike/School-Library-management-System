# School-Library-management-System

A RESTful API for managing a school library system, including:
- Authors
- Books
- Students
- Library Attendants
- Book Borrowing & Returning
Built with Node.js, Express.js, MongoDB, and Mongoose, following a clean MVC architecture.

Project Folder Structure
library-system/
///│///
///├── src/ ///
│   ├── config/              # Database configuration
│   │   └── db.js
│   ├── models/              # Mongoose schemas
│   │   ├── Author.js
│   │   ├── Book.js
│   │   ├── Student.js
│   │   └── LibraryAttendant.js
│   ├── controllers/         # Business logic for each model
│   │   ├── authorController.js
│   │   ├── bookController.js
│   │   ├── studentController.js
│   │   └── attendantController.js
│   ├── routes/              # API routes
│   │   ├── authorRoutes.js
│   │   ├── bookRoutes.js
│   │   ├── studentRoutes.js
│   │   └── attendantRoutes.js
│   ├── middleware/          # Request validation, auth, etc.
│   │   └── validate.js
│   └── app.js               # Express app setup
│
├── docs/                    # API documentation
│   ├── swagger.json
│   └── postman_collection.json
│
├── .env.example             # Environment variables template
├── package.json             # Project dependencies
├── server.js                # Server entry point
└── README.md                # Project README

🚀 Features
- CRUD for Authors, Books, Students, Attendants
- Borrow & Return book workflow
- Book status tracking (IN / OUT)
- Pagination & search for books
- Duplicate ISBN prevention
- Validation middleware
- Postman API documentation

API Endpoints
Authors
* POST /authors – Create author
* GET /authors – Get all authors
* GET /authors/:id – Get single author
* PUT /authors/:id – Update author
* DELETE /authors/:id – Delete author

Books
* POST /books – Create book (must include author IDs)
* GET /books – Get all books
* GET /books/:id – Get one book (populate authors)
* PUT /books/:id – Update book
* DELETE /books/:id – Delete book
* POST /books/:id/borrow – Borrow a book
* POST /books/:id/return – Return a book

Students
* POST /students – Create student
* GET /students – Get all students
* GET /students/:id – Get single student

* Library Attendants
* POST /attendants – Create attendant
* GET /attendants – Get all attendants

Borrow & Return Logic
Borrow
Only if status === IN
Set status=OUT, borrowedBy, issuedBy, returnDate
Response includes populated authors, student, attendant
Return
Only if status === OUT
Reset status=IN, borrowedBy=null, issuedBy=null, returnDate=null






