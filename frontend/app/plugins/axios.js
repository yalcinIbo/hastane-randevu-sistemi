import axios from "axios";

export default defineNuxtPlugin((nuxtApp) => {
  const api = axios.create({
    baseURL: "http://localhost:3001/api",
  });

  // Request Interceptor: Her isteğe Token ekle
  api.interceptors.request.use((config) => {
    // localStorage yerine Nuxt Cookie kullanalım (SSR uyumu için)
    const token = useCookie("mhrs_token").value;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Response Interceptor: 401 (Yetkisiz) hatasında kullanıcıyı logine at
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        const token = useCookie("mhrs_token");
        token.value = null; // Token'ı sil
        navigateTo("/login");
      }
      return Promise.reject(error);
    },
  );

  return {
    provide: {
      api: api,
    },
  };
});
