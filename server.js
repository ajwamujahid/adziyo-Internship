// 1 http module import karo
// const http = require("http");

// // 2️ server create 
// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/plain" }); 
//   res.end("Hello, this is my first Node.js server!");   
// });

// // 3️ port set karo
// const PORT = 4000;

// // 4️ server listen karega
// server.listen(PORT, () => {
//   console.log(`Server is running at http://localhost:${PORT}`);
// });

// ====================== MULTIPLE ROUTES =========================
// const http = require("http");

// const server = http.createServer((req, res) => {
//   if (req.url === "/") {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("Welcome to Home Page");
//   } 
//   else if (req.url === "/about") {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("This is About Page");
//   } 
//   else {
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("404 Page Not Found");
//   }
// });

// const PORT = 4000;
// server.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });



// ======================== FILE SAVE KRNA ========================

// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {
//   if (req.url === "/") {
//     fs.readFile("index.html", (err, data) => {
//       res.writeHead(200, { "Content-Type": "text/html" });
//       res.end(data);
//     });
//   } else {
//     res.writeHead(404);
//     res.end("Not Found");
//   }
// });

// server.listen(3000, () => console.log("Server running on port 3000"));


// ========================= txt file or html file ===================
// const http = require("http");
// const fs = require("fs");
// // const path = require("path");

// // File paths
// // const htmlPath = path.join(__dirname, "index.html");
// // const logFile = path.join(__dirname, "message.txt");

// // Function to log user visit
// function logVisit(url) {
//   const time = new Date().toLocaleString();
//   const log = `User visited ${url} at ${time}\n`;
//   fs.appendFile(logFile, log, (err) => {
//     if (err) console.error("Error writing log:", err);
//   });
// }

// // Create HTTP server
// const server = http.createServer((req, res) => {
//   logVisit(req.url); 
//   // Serve HTML file
//   fs.readFile(htmlPath, (err, data) => {
//     if (err) {
//       res.writeHead(500, { "Content-Type": "text/plain" });
//       res.end("Error loading HTML file");
//     } else {
//       res.writeHead(200, { "Content-Type": "text/html" });
//       res.end(data);
//     }
//   });
// });

// // Start the server
// server.listen(3000, () => {
//   console.log("Server running at http://localhost:3000");
// });



// ======================== html and file log saver  =================

// const http = require("http");
// const fs = require("fs");

// // File names
// const htmlFile = "index.html";
// const logFile = "message.txt";

// // Function to log user visits
// function logVisit(url) {
//   const time = new Date().toLocaleString();
//   const log = `User visited ${url} at ${time}\n`;

//   fs.appendFile(logFile, log, (err) => {
//     if (err) {
//       console.error("Error writing to log file:", err);
//     }
//   });
// }

// const server = http.createServer((req, res) => {
//   logVisit(req.url); 
//   if (req.url === "/" || req.url === "/index.html") {
    
//     fs.readFile(htmlFile, (err, data) => {
//       if (err) {
//         res.writeHead(500, { "Content-Type": "text/plain" });
//         res.end("Error loading HTML file");
//       } else {
//         res.writeHead(200, { "Content-Type": "text/html" });
//         res.end(data);
//       }
//     });
//   } else {
   
//     res.writeHead(404, { "Content-Type": "text/html" });
//     res.end(`<h1>404 - Page Not Found</h1>
//              <p>The page you're looking for doesn't exist.</p>`);
//   }
// });


// server.listen(3000, () => {
//   console.log("Server running at http://localhost:3000");
// });

// ============ IMPORT AND EXXPORT ===================


// 1️ logger.js se function import kiya
import { logMessage } from "./logger.js";

// 2️ Ab function use karte hain
logMessage("Server started successfully!");

console.log("This is server.js file running...");


