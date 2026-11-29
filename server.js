// Assignment 2 — Route Academy Node JS BootCamp
// Part 2: Simple CRUD Operations Using HTTP (5 Grades)
//
// Rules from the brief:
// - Use the fs module to read and write data from a JSON file (e.g., users.json).
// - Do not store or manage data using arrays (in memory).
//Note I fellow you intruction by using fs module
// #region API 1 — POST /user (1 Grade)
// Add a new user; make sure the email doesn't exist before.
// { "name": "User 1", "age": 27, "email": "user@email.com" } -> { "message": "User added successfully." }
// same email again
//                                           -> { "message": "Email already exists." }

// required all libraries we need
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

function searchAboutUserByID(usersArrObjs, userID) {
  // check if user id existed
  return usersArrObjs.find((userObj) => userObj.id === userID);
}

const server = http.createServer((req, res) => {
  // users.json absoulute path
  const usersJsonPath = path.resolve("./users.json");
  // read the users json file
  const usersArrJSON = fs.readFileSync(usersJsonPath);
  // conver the users json to object
  const usersArrObjs = JSON.parse(usersArrJSON);
  // distract url and method from request
  const { url, method } = req;

  // Get all users API
  if (url == "/user" && method == "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(JSON.parse(fs.readFileSync(usersJsonPath))));
  }
  //   Sign in API
  else if (url === "/user" && method === "POST") {
    let userData = "";
    req.on("data", (chunk) => {
      userData += chunk;
    });
    req.on("end", () => {
      const isUserExisted = usersArrObjs.filter(
        (userObj) => userObj.email === JSON.parse(userData).email,
      );
      if (isUserExisted.length) {
        res.end('{ "message": "Email already exists." }');
      } else {
        const checkAvailableID = usersArrObjs.map((userObj) => userObj.id);
        let nextID = 0;
        if (!checkAvailableID.length) {
          nextID = String(1);
        } else {
          nextID = String(+checkAvailableID.at(-1) + 1);
        }

        usersArrObjs.push({ id: nextID, ...JSON.parse(userData) });

        fs.writeFileSync(usersJsonPath, JSON.stringify(usersArrObjs));
        res.writeHead(201, { "content-type": "application/json" });
        res.end('{ "message": "User added successfully." }');
      }
    });
  }
  // Patch user object based of its id
  else if (
    url.split("/")[1] === "user" &&
    !isNaN(url.split("/").at(-1)) &&
    method === "PATCH"
  ) {
    const userID = url.split("/").at(-1);
    const userObjFound = searchAboutUserByID(usersArrObjs, userID);

    let userData = "";
    if (userObjFound) {
      req.on("data", (chunk) => {
        userData += chunk;
      });

      req.on("end", () => {
        const userDataToChange = JSON.parse(userData);
        for (let key of Object.keys(userDataToChange)) {
          if (key === "id") continue;
          userObjFound[key] = userDataToChange[key];
        }

        res.writeHead(201, { "content-type": "application/json" });

        fs.writeFileSync(usersJsonPath, JSON.stringify(usersArrObjs));

        res.end(
          `{ "message": "User ${Object.keys(userDataToChange)
            .filter((userkey) => userkey != "id")
            .join(", ")} updated successfully." }`,
        );
      });
    } else {
      res.writeHead(404, { "content-type": "application/json" });

      res.end('{ "message": "User ID not found." }');
    }
  }
  // Delete API
  else if (
    url.split("/")[1] === "user" &&
    !isNaN(url.split("/").at(-1)) &&
    method === "DELETE"
  ) {
    const userID = url.split("/").at(-1);
    const userObjFound = searchAboutUserByID(usersArrObjs, userID);
    if (userObjFound) {
      const updatedUsersArrObjs = usersArrObjs.filter(
        (userObj) => userObj.id !== userID,
      );
      fs.writeFileSync(usersJsonPath, JSON.stringify(updatedUsersArrObjs));
      res.writeHead(201, { "content-type": "application/json" });
      res.end('{ "message": "User deleted successfully." }');
    } else {
      res.writeHead(200, { "content-type": "application/json" });
      res.end('{ "message": "User ID not found." }');
    }
  } // search API GET /user/:id
  else if (
    url.split("/")[1] === "user" &&
    !isNaN(url.split("/").at(-1)) &&
    method === "GET"
  ) {
    const userID = url.split("/").at(-1);
    const userObjFound = searchAboutUserByID(usersArrObjs, userID);
    if (userObjFound) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(userObjFound));
    } else {
      res.writeHead(404, { "content-type": "application/json" });
      res.end('{ "message": "User not found." }');
    }
  }
  req.on("error", (error) => console.log(error.message ?? error));
  res.on("error", (error) => console.log(error.message ?? error));
});
const PORT = 3000;
server.listen(PORT, () => console.log(`server is running using port:${PORT}`));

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
