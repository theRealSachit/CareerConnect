//experiment 2 server.js
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'exp2-sample.txt');

// CREATE
fs.writeFileSync(filePath, 'Line 1: File created using Node.js fs module.\n', 'utf-8');
console.log('=== CREATE ===');
console.log('exp2-sample.txt created.');

// READ
let content = fs.readFileSync(filePath, 'utf-8');
console.log('\n=== READ ===');
console.log(content.trim());

// UPDATE (append)
fs.appendFileSync(filePath, 'Line 2: File updated using appendFileSync.\n', 'utf-8');
content = fs.readFileSync(filePath, 'utf-8');
console.log('\n=== UPDATE & READ ===');
console.log(content.trim());

// DELETE
fs.unlinkSync(filePath);
console.log('\n=== DELETE ===');
console.log('exp2-sample.txt deleted.');