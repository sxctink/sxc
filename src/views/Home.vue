<template>
  <div class="home">
    <CategoryTag :categories="categories" :tags="tags" />
    <ArticleList :articles="articles" :loading="loading" />
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';
import ArticleList from '../components/ArticleList.vue';
import CategoryTag from '../components/CategoryTag.vue';

export default {
  name: 'Home',
  components: { ArticleList, CategoryTag },
  computed: {
    ...mapState(['articles', 'categories', 'tags', 'loading'])
  },
  methods: {
    ...mapActions(['fetchArticles', 'fetchCategories', 'fetchTags'])
  },
  mounted() {
    this.fetchArticles();
    this.fetchCategories();
    this.fetchTags();
  }
};
</script>