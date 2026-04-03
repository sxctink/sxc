<template>
  <div class="search-page">
    <h2 class="page-title">搜索结果: "{{ $route.query.keyword }}"</h2>
    <ArticleList :articles="articles" :loading="loading" />
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';
import ArticleList from '../components/ArticleList.vue';

export default {
  name: 'Search',
  components: { ArticleList },
  computed: {
    ...mapState(['articles', 'loading'])
  },
  methods: {
    ...mapActions(['fetchArticles'])
  },
  mounted() {
    this.fetchArticles({ keyword: this.$route.query.keyword });
  }
};
</script>

<style scoped>
.page-title { margin-bottom: 24px; font-size: 24px; color: #333; }
</style>