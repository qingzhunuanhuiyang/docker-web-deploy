const express = require('express');
const mariadb = require('mariadb');
const cors = require('cors');
const app = express();
const port = 8080;

// 中间件
app.use(cors());
app.use(express.json());

// 数据库连接池（使用我们创建的company_user账号，和mariadb驱动）
const pool = mariadb.createPool({
  host: 'mariadb',
  user: 'company_user',
  password: 'Company@123456',
  database: 'company_db',
  connectionLimit: 5
});
// 查询所有企业信息接口
app.get('/api/info', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query("SELECT * FROM company_info");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: '数据查询失败', msg: err.message });
  } finally {
    if (conn) conn.release();
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`✅ 后端服务已启动: http://localhost:${port}`);
});
