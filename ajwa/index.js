#!/usr/bin/env node
import fs from "fs";
import path from "path";

console.log("Ajwa package installed!");
console.log("Creating your project folder...");

const dir = path.join(process.cwd(), "ajwa-project");

if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir);
  fs.writeFileSync(
    path.join(dir, "index.js"),
    'console.log("Hello from Ajwa project!")'
  );
  console.log("'ajwa-project' folder created successfully!");
} else {
  console.log("Folder already exists, skipping...");
}


