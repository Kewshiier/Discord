const fs = require("fs");
const path = require("path");

const logPath = path.join(__dirname, "../logs");

function log(type, message) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${type}] ${message}\n`;

  console.log(logMessage.trim());

  if (!fs.existsSync(logPath)) {
    fs.mkdirSync(logPath, { recursive: true });
  }

  const filename = `${new Date().toISOString().split("T")[0]}.log`;
  fs.appendFileSync(path.join(logPath, filename), logMessage);
}

module.exports = {
  info: (message) => log("INFO", message),
  warn: (message) => log("WARN", message),
  error: (message) => log("ERROR", message),
  success: (message) => log("SUCCESS", message),
};
