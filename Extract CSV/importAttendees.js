const fs = require("fs");
const csv = require("csv-parser"); // Make sure you installed this

// your script here...


// ------------------------------
//   CONFIGURATION
// ------------------------------
const inputCSV = "TestAttendees.csv";
const outputSQL = "users_inserts.sql";
const tableName = "tbl_Users";

// ------------------------------
//   SQL FILE HEADER
// ------------------------------
function escapeSQL(str) {
  return str.replace(/'/g, "''"); // doubles single quotes for SQL safety
}
let sqlOutput = `INSERT INTO ${tableName} (Email, Username, IsWinner, IsOnTime)\nVALUES\n`;

let first = true;

fs.createReadStream(inputCSV)
  .pipe(csv({ headers: false }))
  .on("data", (row) => {
    const username = row[0]?.trim();
    if (!username || username === "Username") return;

    const safeUsername = escapeSQL(username);

    // Add comma before each entry except the first one
    if (!first) {
      sqlOutput += `\n`;
    }
    first = false;

    sqlOutput += `('', '${safeUsername}', 0, 0),`;
  })
  .on("end", () => {
    sqlOutput += `\nGO\n`;  // Only add GO once at the end
    fs.writeFileSync(outputSQL, sqlOutput);
    console.log(`✅ SQL file created: ${outputSQL}`);
  });
