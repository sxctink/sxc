import Vue from 'vue';
import Vuex from 'vuex';
import axios from 'axios';

Vue.use(Vuex);

const api = axios.create({
  baseURL: '/api'
});

export default new Vuex.Store({
  state: {
    articles: [],
    currentArticle: null,
    categories: [],
    tags: [],
    loading: false
  },
  mutations: {
    SET_ARTICLES(state, articles) {
      state.articles = articles;
    },
    SET_CURRENT_ARTICLE(state, article) {
      state.currentArticle = article;
    },
    SET_CATEGORIES(state, categories) {
      state.categories = categories;
    },
    SET_TAGS(state, tags) {
      state.tags = tags;
    },
    SET_LOADING(state, loading) {
      state.loading = loading;
    }
  },
  actions: {
    async fetchArticles({ commit }, params = {}) {
      commit('SET_LOADING', true);
      const { data } = await api.get('/articles', { params });
      commit('SET_ARTICLES', data.data);
      commit('SET_LOADING', false);
      return data;
    },
    async fetchArticle({ commit }, id) {
      commit('SET_LOADING', true);
      const { data } = await api.get(`/articles/${id}`);
      commit('SET_CURRENT_ARTICLE', data);
      commit('SET_LOADING', false);
    },
    async fetchCategories({ commit }) {
      const { data } = await api.get('/categories');
      commit('SET_CATEGORIES', data);
    },
    async fetchTags({ commit }) {
      const { data } = await api.get('/tags');
      commit('SET_TAGS', data);
    }
  }
});