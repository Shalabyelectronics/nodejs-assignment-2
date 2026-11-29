# Assignment 2 — Node.js Core Modules & HTTP CRUD

> **Course:** Node JS BootCamp (Route Academy)
> **Module / Topic:** Part 2 — Node.js core modules, the `http` module and a JSON-file CRUD API

## About This Assignment

This repository contains my solutions for **Assignment 2** of the **Node JS BootCamp**. Part 1 practises Node's built-in modules: `path`, `fs` (sync and async), `events`, `os`, streams and `zlib`. Part 2 is a small users API built with the core `http` module only, where every request reads and writes a `users.json` file. Part 3 is a LeetCode bonus problem (_Kth Missing Positive Number_).

## Objectives

- Solve 20 core-module exercises (`assignment2.js`)
- Build 5 CRUD endpoints on `/user` with the `http` and `fs` modules (`server.js`)
- Test every endpoint in a Postman collection
- Complete the LeetCode _Kth Missing Positive Number_ bonus (`bonus.js`)

## Tech Stack

- Node.js (core modules only, no npm packages)
- Postman for testing the API

## How to Run

```bash
# Clone the repository
git clone <repo-url>
cd nodeJS_assignment_2

# Part 1: core modules
node assignment2.js

# Part 2: users API (then use Postman)
node server.js

# Bonus
node bonus.js
```

## Project Structure

```
nodeJS_assignment_2/
├── assignment2.js   # Part 1: core modules Q1–Q20
├── server.js        # Part 2: HTTP CRUD API (runs on port 3000)
├── users.json       # Part 2: the data file the API reads and writes
├── nodejsAssignment2.postman_collection.json   # exported Postman collection
├── bonus.js         # Part 3: LeetCode bonus
└── README.md
```

## API Endpoints

| Method | URL | What it does |
|---|---|---|
| POST | `/user` | Add a user (email must be new) |
| GET | `/user` | Get all users |
| GET | `/user/:id` | Get one user |
| PATCH | `/user/:id` | Update name, age or email |
| DELETE | `/user/:id` | Delete a user |

## Postman Collection

- Shared link: [nodejsAssignment2 collection](https://shalabyelectronics-290850.postman.co/workspace/Mohamed-Tareq-Mohamed-Yahia-Sha~e209bf1d-16eb-4495-80ba-f1ec4960cf36/collection/51718478-66ebe290-b4cb-43e5-8cff-b03def1ac3ac?action=share&creator=51718478&active-environment=51718478-7f88bdf6-f63a-4581-97eb-c3aa7f60b3b7)
- Exported file: `nodejsAssignment2.postman_collection.json` (Postman → Import)

Base URL: `http://localhost:3000`

## Status

Part 1 (core modules) and Part 2 (CRUD API) are complete. The bonus is not done yet.
