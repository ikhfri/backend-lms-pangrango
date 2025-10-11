# Quiz and Attempt API Documentation

This document describes the API endpoints for Quiz and Quiz Attempt management in the LMS.

## Authentication

All endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Quiz Endpoints

### Create Quiz
**POST** `/quiz`

Creates a new quiz for a class.

**Request Body:**
```json
{
  "classId": "uuid-string",
  "title": "Quiz Title",
  "type": "MULTIPLE_CHOICE" | "MULTIPLE_ANSWER" | "TRUE_FALSE" | "ESSAY",
  "question": "What is the question?",
  "options": ["Option 1", "Option 2", "Option 3"], // Optional, for choice questions
  "correctAnswer": "correct-answer-value" // Optional, varies by quiz type
}
```

### Get All Quizzes
**GET** `/quiz`

Returns all quizzes with class and attempt information.

### Get Quiz by ID
**GET** `/quiz/:id`

Returns a specific quiz with full details including attempts.

### Get Quizzes by Class
**GET** `/quiz/class/:classId`

Returns all quizzes for a specific class.

### Update Quiz
**PUT** `/quiz/:id`

Updates an existing quiz. All fields are optional.

**Request Body:**
```json
{
  "title": "Updated Title",
  "question": "Updated question?",
  "type": "ESSAY",
  "options": ["New Option 1", "New Option 2"],
  "correctAnswer": "new-correct-answer"
}
```

### Delete Quiz
**DELETE** `/quiz/:id`

Deletes a quiz and all associated attempts.

## Quiz Attempt Endpoints

### Create Attempt (Submit Quiz)
**POST** `/attempt`

Submits an attempt for a quiz. Automatically grades non-essay questions.

**Request Body:**
```json
{
  "quizId": "uuid-string",
  "answer": "answer-value" // Can be string, array, or any value depending on quiz type
}
```

**Auto-grading Logic:**
- **MULTIPLE_CHOICE/TRUE_FALSE**: 100% if correct, 0% if incorrect
- **MULTIPLE_ANSWER**: Partial credit based on correct vs incorrect selections
- **ESSAY**: Requires manual grading (score = 0, status = PENDING)

### Get All Attempts
**GET** `/attempt`

Returns all quiz attempts (admin/instructor view).

### Get Current User's Attempts
**GET** `/attempt/my`

Returns quiz attempts for the authenticated user.

### Get Attempt by ID
**GET** `/attempt/:id`

Returns a specific attempt with full details.

### Get Attempts by User
**GET** `/attempt/user/:userId`

Returns all attempts for a specific user.

### Get Attempts by Quiz
**GET** `/attempt/quiz/:quizId`

Returns all attempts for a specific quiz.

### Grade Attempt
**PUT** `/attempt/:id/grade`

Manually grade an attempt (typically for essay questions).

**Request Body:**
```json
{
  "score": 85, // 0-100
  "status": "PASSED" | "FAILED" | "PENDING",
  "comment": "Optional feedback comment"
}
```

### Delete Attempt
**DELETE** `/attempt/:id`

Deletes a quiz attempt.

## Quiz Types and Answer Formats

### MULTIPLE_CHOICE
- **Options**: Array of strings
- **Correct Answer**: Single string matching one option
- **User Answer**: Single string

Example:
```json
{
  "type": "MULTIPLE_CHOICE",
  "question": "What is 2+2?",
  "options": ["3", "4", "5", "6"],
  "correctAnswer": "4"
}
```

### MULTIPLE_ANSWER
- **Options**: Array of strings
- **Correct Answer**: Array of correct option strings
- **User Answer**: Array of selected option strings

Example:
```json
{
  "type": "MULTIPLE_ANSWER",
  "question": "Which are programming languages?",
  "options": ["JavaScript", "HTML", "Python", "CSS"],
  "correctAnswer": ["JavaScript", "Python"]
}
```

### TRUE_FALSE
- **Options**: Not required
- **Correct Answer**: Boolean (true/false)
- **User Answer**: Boolean

Example:
```json
{
  "type": "TRUE_FALSE",
  "question": "The earth is round.",
  "correctAnswer": true
}
```

### ESSAY
- **Options**: Not required
- **Correct Answer**: Not required
- **User Answer**: String (essay text)

Example:
```json
{
  "type": "ESSAY",
  "question": "Explain the concept of object-oriented programming.",
  "correctAnswer": null
}
```

## Response Status Codes

- **200**: Success
- **201**: Created successfully
- **400**: Bad request (validation error)
- **401**: Unauthorized (invalid/missing token)
- **404**: Resource not found
- **500**: Internal server error

## Grading System

- **Passing Grade**: 70% or higher
- **Status Values**:
  - `PENDING`: Not yet graded (essays) or auto-graded
  - `PASSED`: Score >= 70%
  - `FAILED`: Score < 70%

## Example Usage

### Creating a Multiple Choice Quiz
```bash
curl -X POST http://localhost:3000/quiz \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "classId": "class-uuid",
    "title": "Basic Math Quiz",
    "type": "MULTIPLE_CHOICE",
    "question": "What is 5 × 3?",
    "options": ["10", "15", "20", "25"],
    "correctAnswer": "15"
  }'
```

### Submitting a Quiz Attempt
```bash
curl -X POST http://localhost:3000/attempt \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "quizId": "quiz-uuid",
    "answer": "15"
  }'
```

### Grading an Essay Attempt
```bash
curl -X PUT http://localhost:3000/attempt/attempt-uuid/grade \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "score": 85,
    "status": "PASSED",
    "comment": "Good understanding of the concepts, but could use more examples."
  }'
```
