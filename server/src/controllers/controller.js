const pool = require('../config/db');

exports.getListTable = async (req, res) => {
  try {
    const result = await pool.query(`select table_schema||'.'||table_name as table_fullname
 from information_schema."tables"
 where table_type = 'BASE TABLE'
  and table_schema not in ('pg_catalog', 'information_schema');`);
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getRows = async (req, res) => {
  try {
    const tableName = req.params.tableName;
    const result = await pool.query(
  `SELECT * FROM ${tableName}`
);
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getConnection = (req, res) => {
  res.json({
    host: pool.options.host,
    port: pool.options.port,
    database: pool.options.database,
    user: pool.options.user,
  });
};