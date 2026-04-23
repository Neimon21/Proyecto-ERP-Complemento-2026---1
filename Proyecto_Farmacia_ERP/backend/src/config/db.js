require('dotenv').config();

const dbConfig = {
  user: process.env.DB_USER || '',
  password: process.env.DB_PASSWORD || '',
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_DATABASE || '',
  port: Number(process.env.DB_PORT || 1433),
};

module.exports = dbConfig;
