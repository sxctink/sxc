<template>
  <div class="article-page">
    <div v-if="loading" class="loading">加载中...</div>
    <ArticleDetail v-else-if="article" :article="article" />
    <div v-else class="not-found">文章不存在</div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';
import ArticleDetail from '../components/ArticleDetail.vue';

export default {
  name: 'Article',
  components: { ArticleDetail },
  computed: {
    ...mapState({
      article: 'currentArticle',
      loading: 'loading'
    })
  },
  methods: {
    ...mapActions(['fetchArticle'])
  },
  mounted() {
    this.fetchArticle(this.$route.params.id);
  }
};
</script>

<style scoped>
.loading, .not-found { text-align: center; padding: 60px; color: #999; font-size: 16px; }
</style>