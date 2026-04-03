const express = require('express');
const router = express.Router();
const articles = require('../data/articles.json');

// 获取文章列表（支持分页、分类、标签筛选）
router.get('/articles', (req, res) => {
  let result = [...articles];

  const { category, tag, page = 1, limit = 10, keyword } = req.query;

  // 分类筛选
  if (category) {
    result = result.filter(a => a.category === category);
  }

  // 标签筛选
  if (tag) {
    result = result.filter(a => a.tags.includes(tag));
  }

  // 关键词搜索
  if (keyword) {
    const kw = keyword.toLowerCase();
    result = result.filter(a =>
      a.title.toLowerCase().includes(kw) ||
      a.summary.toLowerCase().includes(kw)
    );
  }

  // 排序（最新优先）
  result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // 分页
  const start = (page - 1) * limit;
  const end = start + parseInt(limit);
  const paginated = result.slice(start, end);

  res.json({
    total: result.length,
    page: parseInt(page),
    limit: parseInt(limit),
    data: paginated
  });
});

// 获取单篇文章
router.get('/articles/:id', (req, res) => {
  const article = articles.find(a => a.id === req.params.id);
  if (!article) {
    return res.status(404).json({ error: '文章不存在' });
  }
  res.json(article);
});

// 获取所有分类
router.get('/categories', (req, res) => {
  const categories = [...new Set(articles.map(a => a.category))];
  res.json(categories);
});

// 获取所有标签
router.get('/tags', (req, res) => {
  const tags = articles.flatMap(a => a.tags);
  const uniqueTags = [...new Set(tags)];
  res.json(uniqueTags);
});

module.exports = router;