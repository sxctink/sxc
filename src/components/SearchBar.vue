<template>
  <div class="search-bar">
    <input
      v-model="keyword"
      @keyup.enter="search"
      placeholder="搜索文章..."
    />
  </div>
</template>

<script>
export default {
  name: 'SearchBar',
  data() {
    return { keyword: '' };
  },
  methods: {
    search() {
      if (this.keyword.trim()) {
        this.$router.push({ name: 'Search', query: { keyword: this.keyword } });
      }
    }
  }
};
</script>

<style scoped>
.search-bar input { padding: 8px 12px; border: 1px solid #ddd; border-radius: 4px; width: 200px; font-size: 14px; }
.search-bar input:focus { outline: none; border-color: #42b983; }
</style>