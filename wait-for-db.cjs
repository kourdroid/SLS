const { Pool } = require('pg');
const pool = new Pool({
  connectionString: 'postgres://postgres:password@localhost:5432/sls'
});

pool.connect()
  .then(() => {
    console.log("Database connected!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Failed to connect to database", err.message);
    process.exit(1);
  });
