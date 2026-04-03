import Vue from 'vue';
import VueRouter from 'vue-router';
import Home from '../views/Home.vue';
import Article from '../views/Article.vue';
import Category from '../views/Category.vue';
import Tag from '../views/Tag.vue';
import Search from '../views/Search.vue';

Vue.use(VueRouter);

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/article/:id', name: 'Article', component: Article },
  { path: '/category/:name', name: 'Category', component: Category },
  { path: '/tag/:name', name: 'Tag', component: Tag },
  { path: '/search', name: 'Search', component: Search }
];

const router = new VueRouter({
  mode: 'history',
  routes
});

export default router;