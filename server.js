// Assignment 2 — Route Academy Node JS BootCamp
// Part 2: Simple CRUD Operations Using HTTP (5 Grades)
//
// Rules from the brief:
// - Use the fs module to read and write data from a JSON file (e.g., users.json).
// - Do not store or manage data using arrays (in memory).

// #region API 1 — POST /user (1 Grade)
// Add a new user; make sure the email doesn't exist before.
// { "name": "User 1", "age": 27, "email": "user@email.com" } -> { "message": "User added successfully." }
// same email again                                           -> { "message": "Email already exists." }

// #endregion

// #region API 2 — PATCH /user/id (1 Grade)
// Update name, age or email by ID (ID from the URL); update the JSON file.
// { "age": 30 } -> { "message": "User age updated successfully." }
// /user/99      -> { "message": "User ID not found." }

// #endregion

// #region API 3 — DELETE /user/id (1 Grade)
// Delete a user by ID (ID from the URL); delete it from the file.
// /user/1  -> { "message": "User deleted successfully." }
// /user/99 -> { "message": "User ID not found." }

// #endregion

// #region API 4 — GET /user (1 Grade)
// Get all users from the JSON file.
// -> [ { "id": 1, "name": "User 1", "age": 27, "email": "user@email.com" } ]

// #endregion

// #region API 5 — GET /user/:id (1 Grade)
// /user/1  -> { "id": 1, "name": "User 1", "age": 27, "email": "user@email.com" }
// /user/99 -> { "message": "User not found." }

// #endregion
