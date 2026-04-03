import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
  }),
  actions: {
    setUser(userData, token) {
      this.user = userData;
      this.token = token;
      if (process.client) localStorage.setItem('mhrs_token', token);
    },
    logout() {
      this.user = null;
      this.token = null;
      if (process.client) localStorage.removeItem('mhrs_token');
      navigateTo('/login');
    }
  }
})