const db = require('./db');
async function run() {
    const [rows] = await db.query('SELECT * FROM user');
    console.log(rows);
    process.exit();
}
run();
