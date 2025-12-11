const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "../data/database.json");

let database = {
  warnings: {},
  levels: {},
  tickets: {},
  polls: {},
  giveaways: {},
  tempRoles: {},
  config: {},
};

function loadDatabase() {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, "utf8");
      database = JSON.parse(data);
      console.log("✅ Database loaded successfully");
    } else {
      saveDatabase();
      console.log("✅ New database created");
    }
  } catch (error) {
    console.error("Error loading database:", error);
  }
}

function saveDatabase() {
  try {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dbPath, JSON.stringify(database, null, 2));
  } catch (error) {
    console.error("Error saving database:", error);
  }
}

function getDatabase() {
  return database;
}

module.exports = {
  loadDatabase,
  saveDatabase,
  getDatabase,
};
