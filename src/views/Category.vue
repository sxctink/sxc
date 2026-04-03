<template>
  <div class="category-page">
    <h2 class="page-title">分类: {{ $route.params.name }}</h2>
    <ArticleList :articles="articles" :loading="loading" />
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';
import ArticleList from '../components/ArticleList.vue';

export default {
  name: 'Category',
  components: { ArticleList },
  computed: {
    ...mapState(['articles', 'loading'])
  },
  methods: {
    ...mapActions(['fetchArticles'])
  },
  mounted() {
    this.fetchArticles({ category: this.$route.params.name });
  }
};
</script>

<style scoped>
.page-title { margin-bottom: 24px; font-size: 24px; color: #333; }
</style>