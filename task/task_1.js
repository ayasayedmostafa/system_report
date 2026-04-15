const os = require('os');

console.log("System Info:");
console.log("OS:", os.type());
console.log("Arch:", os.arch());
console.log("Hostname:", os.hostname());

let total = os.totalmem();
let free = os.freemem();
let used = total - free;

let totalGB = (total / (1024 * 1024 * 1024)).toFixed(2);
let freeGB = (free / (1024 * 1024 * 1024)).toFixed(2);
let usedGB = (used / (1024 * 1024 * 1024)).toFixed(2);

let percent = ((used / total) * 100).toFixed(2);

console.log("\nMemory:");
console.log("Total:", totalGB, "GB");
console.log("Free:", freeGB, "GB");
console.log("Used:", usedGB, "GB");
console.log("Usage:", percent + "%");

console.log("\nUser:");
console.log("Username:", os.userInfo().username);
console.log("Home:", os.homedir());

console.log("\nCPU:");
console.log("Cores:", os.cpus().length);

let up = os.uptime();
let hours = (up / 3600).toFixed(2);

console.log("\nUptime:");
console.log("Hours:", hours);