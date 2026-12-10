const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());

// 静态资源白名单：禁止公开访问后端源码/配置，防止信息泄露
const BLOCKED_PATHS = [
  /^\/server\.js$/,
  /^\/package(?:-lock)?\.json$/,
  /^\/wrangler\.toml$/,
  /^\/node_modules(?:\/|$)/,
  /^\/\.git(?:\/|$)/,
  /^\/\.gitignore$/
];
app.use((req, res, next) => {
  if (BLOCKED_PATHS.some((re) => re.test(req.path))) {
    return res.status(403).json({ error: '禁止访问' });
  }
  next();
});

app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
