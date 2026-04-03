<template>
  <div class="article-list">
    <div v-if="loading" class="loading">加载中...</div>
    <div v-else-if="articles.length === 0" class="empty">暂无文章</div>
    <div v-else v-for="article in articles" :key="article.id" class="article-item">
      <h3>
        <router-link :to="`/article/${article.id}`">{{ article.title }}</router-link>
      </h3>
      <p class="summary">{{ article.summary }}</p>
      <div class="meta">
        <span>分类: <router-link :to="`/category/${article.category}`">{{ article.category }}</router-link></span>
        <span class="tags">标签:
          <router-link v-for="tag in article.tags" :key="tag" :to="`/tag/${tag}`" class="tag">
            {{ tag }}
          </router-link>
        </span>
        <span>日期: {{ article.createdAt }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ArticleList',
  props: {
    articles: { type: Array, default: () => [] },
    loading: { type: Boolean, default: false }
  }
};
</script>

<style scoped>
.article-list { display: flex; flex-direction: column; gap: 24px; }
.article-item { padding: 24px; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
.article-item h3 { margin-bottom: 12px; font-size: 20px; }
.article-item h3 a { color: #333; }
.article-item h3 a:hover { color: #42b983; }
.summary { color: #666; margin-bottom: 16px; line-height: 1.6; }
.meta { font-size: 14px; color: #999; }
.meta span { margin-right: 20px; }
.meta a { color: #42b983; }
.tag { margin-right: 8px; }
.loading, .empty { text-align: center; padding: 40px; color: #999; }
</style>