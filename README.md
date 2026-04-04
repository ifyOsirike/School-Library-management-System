# Library Management API

A simple Node.js + Express backend for managing books, authors, students, and attendants. This project follows an MVC (Model-View-Controller) structure for clean and scalable code organization.

Project Folder Structure
```
├── config/                 # Contains configuration files (e.g., database connection)
│   └── db.js              # Sets up and exports database connection
├── controllers/           # Handles request logic (business logic layer)
│   ├── attendantctrl.js   # Controller for attendant-related operations
│   ├── authorsctrl.js     # Controller for author-related operations
│   ├── bookctrl.js        # Controller for book-related operations
│   └── studentctrl.js     # Controller for student-related operations
├── models/                # Defines database schemas/models
│   ├── attendantmodel.js  # Schema/model for attendants
│   ├── authormodel.js     # Schema/model for authors
│   ├── booksmodel.js      # Schema/model for books
│   └── studentmodel.js    # Schema/model for students
├── routes/                # Defines API routes/endpoints
│   ├── attendantroute.js  # Routes for attendant APIs
│   ├── authorsroute.js    # Routes for author APIs
│   ├── booksroute.js      # Routes for book APIs
│   └── studentroute.js    # Routes for student APIs
├── index.js               # Main entry point of the application
├── middleware.js          # Custom middleware functions (e.g., auth, logging)
└── README.md              # Project documentation
```
## Features
- CRUD for Authors, Books, Students, Attendants
- Borrow & Return book workflow
- Book status tracking (IN / OUT)
- Pagination & search for books
- Postman API documentation

### API Endpoints
#### Authors
* POST /authors – Create author
* GET /authors – Get all authors
* GET /authors/:id – Get single author
* PUT /authors/:id – Update author
* DELETE /authors/:id – Delete author

#### Books
* POST /books – Create book (must include author IDs)
* GET /books – Get all books
* GET /books/:id – Get one book (populate authors)
* PUT /books/:id – Update book
* DELETE /books/:id – Delete book
* POST /books/:id/borrow – Borrow a book
* POST /books/:id/return – Return a book

#### Students
* POST /students – Create student
* GET /students – Get all students
* GET /students/:id – Get single student

* Library Attendants
* POST /attendants – Create attendant
* GET /attendants – Get all attendants

#### Borrow & Return Logic
Borrow
Only if status === IN
Set status=OUT, borrowedBy, issuedBy, returnDate
Response includes populated authors, student, attendant
Return
Only if status === OUT
Reset status=IN, borrowedBy=null, issuedBy=null, returnDate=null

### Architecture Overview
Client → Routes → Controllers → Models → Database
* Models → Define data structure
* Controllers → Handle logic
* Routes → Handle endpoints
* Config → Setup (DB connection)


### Tech Stack
* Node.js
* Express.js
* MongoDB (or your DB)







