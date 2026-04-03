<template>
  <header class="header">
    <div class="header-content">
      <router-link to="/" class="logo">技术博客</router-link>
      <nav class="nav">
        <router-link to="/">首页</router-link>
        <SearchBar />
      </nav>
    </div>
  </header>
</template>

<script>
import SearchBar from './SearchBar.vue';

export default {
  name: 'Header',
  components: { SearchBar }
};
</script>

<style scoped>
.header { background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.1); padding: 16px 0; }
.header-content { max-width: 1200px; margin: 0 auto; padding: 0 20px; display: flex; justify-content: space-between; align-items: center; }
.logo { font-size: 24px; font-weight: bold; color: #42b983; }
.nav { display: flex; align-items: center; gap: 20px; }
.nav a { color: #333; }
</style>