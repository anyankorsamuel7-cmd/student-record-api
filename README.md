# Student Record API

## Project Description

The Student Record API is a backend application
developed using Node.js and Express.js.

It manages student records through CRUD operations
(Create, Read, Update and Delete).

The application uses an in-memory JavaScript array
to store student information. No database is used.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- Git and GitHub

## Student Information

Each student record contains:

- ID
- Name
- Email
- Course
- Level

## API Endpoints

| Method | Endpoint        | Description      |
|--------|-----------------|------------------|
| GET    |/api/students    | View all students|
| GET    |/api/students/:id| View one student |
| POST   |/api/students    | Add a student    |
| PUT    |/api/students/:id| Update a student |
| DELETE |/api/students/:id| Delete a student |

## Installation

Clone the repository:

git clone YOUR_REPOSITORY_URL

Enter the project folder:

cd student-record-api

Install dependencies:

npm install

## Run the Application

For development:

npm run dev

For normal execution:

npm start

The server runs on:

http://localhost:4000

## Testing

The API can be tested using Postman.

Import the collection located in the postman folder.

## Storage

Student records are stored in memory using
a JavaScript array.

Data resets when the server restarts.

## Group Members

Names of all group members here.
Anyankor Samuel

## Project

Group 1B - Backend Development Capstone Project
for Student Record API