<template>
  <div class="category-tag">
    <div class="section">
      <h4>分类</h4>
      <div class="items">
        <router-link v-for="cat in categories" :key="cat" :to="`/category/${cat}`">
          {{ cat }}
        </router-link>
      </div>
    </div>
    <div class="section">
      <h4>标签</h4>
      <div class="items">
        <router-link v-for="tag in tags" :key="tag" :to="`/tag/${tag}`">
          {{ tag }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CategoryTag',
  props: {
    categories: { type: Array, default: () => [] },
    tags: { type: Array, default: () => [] }
  }
};
</script>

<style scoped>
.category-tag { display: flex; gap: 40px; margin-bottom: 30px; padding: 20px; background: #fff; border-radius: 8px; }
.section h4 { margin-bottom: 12px; color: #333; font-size: 16px; }
.items { display: flex; flex-wrap: wrap; gap: 8px; }
.items a { padding: 4px 12px; background: #f5f5f5; border-radius: 4px; color: #666; font-size: 14px; }
.items a:hover { background: #42b983; color: #fff; }
</style>