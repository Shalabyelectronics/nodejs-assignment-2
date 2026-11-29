// Assignment 2 — Route Academy Node JS BootCamp
// Part 1: Node.js Core Modules (10 Grades)

const { error } = require("node:console");

// #region path (Q1–Q9)

// Q1. Write a function that logs the current file path and directory. (0.5 Grade)
//     Output Example: {File: "/home/user/project/index.js", Dir: "/home/user/project"}

// Question 1 function
function q1() {
  // Object
  const pathObject = {
    File: __filename,
    Dir: __dirname,
  };
  // log
  console.log(pathObject);
}
// Question 1 Call
// q1();

// Q2. Write a function that takes a file path and returns its file name. (0.5 Grade)
//     Input Example: /user/files/report.pdf
//     Output Example: "report.pdf"

function q2(filePath) {
  // import bult-in path module from nodjs
  const path = require("node:path");
  // return the base that contains the file name with it's extenstion
  return path.basename(filePath);
}
// Question 2 Call
// console.log(q2("/user/files/report.pdf"));

// Q3. Write a function that builds a path from an object (0.5 Grade)
//     Input Example: { dir: "/folder", name: "app", ext: ".js" }
//     Output Example: "/folder/app.js"

function q3(fileObject) {
  // import bult-in path module from nodjs
  const path = require("node:path/posix");
  // return the formatted path from the paresed file object
  return path.format(fileObject);
}
// Question 3 Call
// console.log(q3({ dir: "/folder", name: "app", ext: ".js" }));

// Q4. Write a function that returns the file extension from a given file path. (0.5 Grade)
//     Input Example: /docs/readme.md
//     Output Example: ".md"

function q4(filePath) {
  // import bult-in path module from nodjs
  const path = require("node:path");

  // we can use the extname method to get the extension name
  return path.extname(filePath);
}
// Question 4 Call
// console.log(q4("/docs/readme.md"));

// Q5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)
//     Input Example: /home/app/main.js
//     Output Example: { Name: "main", Ext: ".js" }

function q5(filePath) {
  // import bult-in path module from nodjs
  const path = require("node:path");

  // use parse method to convert the file path to file object then extract what we need and use the eccpected keys name.
  const { name: Name, ext: Ext } = path.parse(filePath);
  // return the Name and Ext for the file
  return { Name, Ext };
}
// Question 5 Call
// console.log(q5("/home/app/main.js"));

// Q6. Write a function that checks whether a given path is absolute. (0.5 Grade)
//     Input Example: /home/user/file.txt
//     Output Example: true

function q6(generalPath) {
  // import bult-in path module from nodjs
  const path = require("node:path");
  // return the boolean returned from isAbsolute module
  return path.isAbsolute(generalPath);
}
// Question 6 Call
// console.log(q6("/home/user/file.txt"));

// Q7. Write a function that joins multiple segments (0.5 Grade)
//     Input: "src", "components", "App.js"
//     Output Example: src/components/App.js

function q7(...multipleSegments) {
  // import bult-in path module from nodjs
  const path = require("node:path/posix");
  // return the relative path for the multible segments
  return path.join(...multipleSegments);
}
// Question 7 Call
// console.log(q7("src", "components", "App.js"));

// Q8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
//     Input Example: ./index.js
//     Output Example: /home/user/project/src/index.js

function q8(relativePath) {
  // import bult-in path module from nodjs
  const path = require("node:path");
  // return the absolute basth from the relative path
  return path.resolve(relativePath);
}
// Question 8 Call
// console.log(q8("./index.js"));

// Q9. Write a function that joins two paths. (0.5 Grade)
//     Input Example: /folder1, folder2/file.txt
//     Output Example: /folder1/folder2/file.txt

function q9(pathOne, pathTwo) {
  // import bult-in path module from nodjs
  const path = require("node:path/posix");
  // return the joined path
  return path.join(pathOne, pathTwo);
}
// Question 9 Call
// console.log(q9("/folder1", "folder2/file.txt"));

// #endregion

// #region fs (Q10, Q11, Q14–Q16)

// Q10. Write a function that deletes a file asynchronously. (0.5 Grade)
//      Input Example: /path/to/file.txt
//      Output Example: The file.txt is deleted.

async function q10(filePath) {
  // require fs/promesis and path
  const fs = require("node:fs/promises");
  const path = require("node:path");
  try {
    await fs.unlink(filePath);
    console.log(`The ${path.basename(filePath)} is deleted.`);
  } catch (error) {
    console.log(error.message);
  }
}

// call q10
// q10("./test.txt");

// Q11. Write a function that creates a folder synchronously. (0.5 Grade)
//      Output Example: "Success"

function q11(folderName) {
  // require file system module
  const fs = require("node:fs");
  try {
    fs.mkdirSync(folderName);
    return "Success";
  } catch (error) {
    return error.message;
  }
}

// console.log(q11("noon"));

// Q14. Read a file synchronously and log its contents. (0.5 Grade)
//      Input Example: "./notes.txt"
//      Output Example: the file content => "This is a note."

function q14(fileToRead) {
  // require file system module
  const fs = require("node:fs");

  //   read the file and handle the error if the file do not exist
  try {
    const fileContent = fs.readFileSync(fileToRead, { encoding: "utf-8" });
    return fileContent;
  } catch (error) {
    return error.message;
  }
}

// console.log(q14("./notes.txt"));

// Q15. Write asynchronously to a file. (0.5 Grade)
//      Input: path: "./async.txt", content: "Async save"

async function q15(fileObject) {
  // destructuring Input and content from fileObject
  const { path, content } = fileObject;
  // require the file system module
  const fs = require("node:fs/promises");
  try {
    await fs.writeFile(path, content);
    console.log(`${path} file created successfuly`);
  } catch (error) {
    console.log(error.message);
  }
}

// q15({ path: "./async.txt", content: "Async save" });

// Q16. Check if a directory exists. (0.5 Grade)
//      Input Example: "./notes.txt"
//      Output Example: true

function q16(dirPath) {
  // require file system module
  const fs = require("node:fs");
  // check is the directory or file is exists or not
  return fs.existsSync(dirPath);
}

// console.log(q16("./notes.txt"));

// #endregion

// #region events (Q12, Q13)

// Q12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
//      Output Example: Welcome event triggered!

function q12() {
  // require events module from node and destruct the EventEmitter
  const { EventEmitter } = require("node:events");
  // create an instence from the EventEmitter
  const customEvent = new EventEmitter();

  // create the on event with a callback the log a welcome message
  customEvent.on("start", () => {
    console.log("Welcome event triggered!");
  });
  // emit the on event with the event name start
  customEvent.emit("start");
}

// call q12 function
// q12();

// Q13. Emit a custom "login" event with a username parameter. (0.5 Grade)
//      Input Example: "Ahmed"
//      Output Example: "User logged in: Ahmed"

function q13(username) {
  // require events module from node and destruct the EventEmitter
  const { EventEmitter } = require("node:events");
  // create an instence from the EventEmitter
  const loginEvent = new EventEmitter();

  // create the on event with a callback that take the username to log it
  loginEvent.on("login", (username) => {
    console.log(`User logged in: ${username}`);
  });
  // emit the on event with the event name login
  loginEvent.emit("login", username);
}

// call q13 function
// q13("Ahmed");

// #endregion

// #region os (Q17)

// Q17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
//      Output Example: { Platform: "win32", Arch: "x64" }

function q17() {
  // require the os module
  const os = require("node:os");
  // use platform method to get what is the current platform
  const platform = os.platform();
  // use arch method to get the operating system CPU architecture
  const arch = os.arch();
  return { Platform: platform, Arch: arch };
}

// console.log(q17());

// #endregion

// #region streams (Q18–Q20)

// Q18. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
//      Input Example: "./big.txt"
//      Output Example: log each chunk

async function q18(filePath) {
  // require file system module to use stream
  const fs = require("node:fs");
  try {
    // save data from create read strem with 2 options encoding set to utf8 and highWaterMark to 10 bytes as a demo test so we can see the chunks
    const fileData = fs.createReadStream(filePath, {
      encoding: "utf8",
      highWaterMark: 10,
    });
    // we use for ..of with await to read the cunk promise
    for await (let chunk of fileData) {
      console.log(chunk);
    }
  } catch (error) {
    console.error(error.message);
  }
}

// call q18 function
// q18("./notes.txt");

// Q19. Use readable and writable streams to copy content from one file to another. (0.5 Grade)
//      Input Example: "./source.txt", "./dest.txt"
//      Output Example: File copied using streams

function q19(sourceFile, distenationFile) {
  // require path module
  const path = require("node:path");
  // require file system module
  const fs = require("node:fs");
  // create an absolute path for each file source and destination

  const srcFilePath = path.resolve(sourceFile);
  const distFilePath = path.resolve(distenationFile);

  // creat read stream for the source file
  const readSrcData = fs.createReadStream(srcFilePath);
  // create write stream for the distenation file
  const writeDistData = fs.createWriteStream(distFilePath);
  // write the data to distenation file from the source file throw stream data chunk
  readSrcData.on("data", (chunk) => writeDistData.write(chunk));
  readSrcData.on("end", () => {
    writeDistData.end();
    console.log("File copied using streams");
  });
  // we handle error using error event as we can't use try..catch because this problem happened inside the stream event it self
  readSrcData.on("error", (error) => console.log(error.message));
}

// q19("./notes.txt", "./dist.txt");

// Q20. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
//      Input Example: "./data.txt", "./data.txt.gz"

async function q20(filePath, filePathGZ) {
  // require file system
  const fs = require("node:fs");
  // I did some reasearch and I found out that pipline is better than pipe because it can catch the error in any chain in the pipeline chain
  const { pipeline } = require("node:stream/promises");
  // require ziplib
  const gzLip = require("node:zlib");
  // require path
  const path = require("node:path");
  // create absolute file path
  const absoluteFilePath = path.resolve(filePath);
  // create absolute destination path for gzip file
  const absolateGzFilePath = path.resolve(filePathGZ);
  // create read stream for absoluteFilePath
  const readStreamFile = fs.createReadStream(absoluteFilePath);
  // create write stream for absolateGzFilePath
  const writeStreamGzFile = fs.createWriteStream(absolateGzFilePath);
  // use pipe method to chain readStreamFile with createGzip then to write zipped data to writeStreamGzFile to create the gzip file
  // readStreamFile.pipe(gzLip.createGzip()).pipe(writeStreamGzFile);
  // I used the pipline to handle the errors and perform much better control on the process
  try {
    await pipeline(readStreamFile, gzLip.createGzip(), writeStreamGzFile);
    console.log(`${filePath} was compressed successfully to ${filePathGZ} 🥰`);
  } catch (err) {
    console.error(err.message);
  }

  // use error event to catch any error without breaking the code excution
  // readStreamFile.on("error", (error) => console.log(error.message));
}

// call q20 function
q20("./notes.txt", "./notes.txt.gz");

// #endregion
