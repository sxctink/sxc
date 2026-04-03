<template>
  <article class="article-detail">
    <header class="article-header">
      <h1>{{ article.title }}</h1>
      <div class="meta">
        <span>分类: <router-link :to="`/category/${article.category}`">{{ article.category }}</router-link></span>
        <span class="tags">标签:
          <router-link v-for="tag in article.tags" :key="tag" :to="`/tag/${tag}`" class="tag">{{ tag }}</router-link>
        </span>
        <span>发布时间: {{ article.createdAt }}</span>
      </div>
    </header>
    <div class="article-content" v-html="renderedContent"></div>
  </article>
</template>

<script>
export default {
  name: 'ArticleDetail',
  props: {
    article: { type: Object, default: null }
  },
  computed: {
    renderedContent() {
      if (!this.article) return '';
      return this.article.content
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/\n/g, '<br>');
    }
  }
};
</script>

<style scoped>
.article-detail { background: #fff; padding: 40px; border-radius: 8px; }
.article-header { margin-bottom: 30px; padding-bottom: 20px; border-bottom: 1px solid #eee; }
.article-header h1 { margin-bottom: 16px; font-size: 28px; color: #333; }
.meta { font-size: 14px; color: #999; }
.meta span { margin-right: 20px; }
.meta a { color: #42b983; }
.tag { margin-right: 8px; }
.tags { display: inline-block; }
.article-content { line-height: 1.8; font-size: 16px; color: #333; }
.article-content h2 { margin: 24px 0 16px; font-size: 22px; color: #333; }
.article-content h3 { margin: 20px 0 12px; font-size: 18px; color: #333; }
</style>