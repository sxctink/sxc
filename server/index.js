const express = require('express');
const cors = require('cors');
const articlesRouter = require('./routes/articles');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API 路由
app.use('/api', articlesRouter);

// 静态文件服务（生产环境）
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('../public'));
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});