// Week 3 - Exercise 4: NodeJS core modules
// Core module used: os
// This program displays laptop information on the terminal using the os module.
// Run: node Exercise4.js

const os = require('os');

console.log("Operating System Platform: " + os.platform());
console.log("OS Type: " + os.type());
console.log("OS Release: " + os.release());
console.log("CPU Architecture: " + os.arch());
console.log("Hostname: " + os.hostname());
console.log("Home Directory: " + os.homedir());
console.log("Total Memory (MB): " + (os.totalmem() / 1024 / 1024).toFixed(0));
console.log("Free Memory (MB): " + (os.freemem() / 1024 / 1024).toFixed(0));
console.log("Number of CPU cores: " + os.cpus().length);
console.log("System Uptime (minutes): " + (os.uptime() / 60).toFixed(0));
