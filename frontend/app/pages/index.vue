<template>
  <div
    class="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4 font-sans text-slate-900"
  >
    <!-- Cam Efektli Arka Plan Süsleri -->
    <div
      class="absolute top-0 left-0 w-64 h-64 bg-blue-100 rounded-full filter blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"
    ></div>
    <div
      class="absolute bottom-0 right-0 w-96 h-96 bg-indigo-100 rounded-full filter blur-3xl opacity-50 translate-x-1/3 translate-y-1/3"
    ></div>

    <div
      class="relative w-full max-w-[440px] bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-10 border border-white"
    >
      <!-- Başlık Bölümü -->
      <div class="text-center mb-10">
        <div
          class="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200 mb-4"
        >
          <span class="text-white text-3xl font-bold italic font-serif">H</span>
        </div>
        <h1 class="text-3xl font-black tracking-tight text-slate-800">
          Urfa Sağlık
        </h1>
        <p class="text-slate-400 font-medium mt-1">MHRS Randevu Sistemi</p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleLogin" class="space-y-5">
        <div class="space-y-1.5">
          <label
            class="text-xs font-bold uppercase tracking-wider text-slate-500 ml-4"
            >T.C. Kimlik No</label
          >
          <input
            v-model="form.tcNo"
            type="text"
            maxlength="11"
            placeholder="00000000000"
            class="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all outline-none font-semibold text-slate-700"
          />
        </div>

        <div class="space-y-1.5">
          <label
            class="text-xs font-bold uppercase tracking-wider text-slate-500 ml-4"
            >Şifre</label
          >
          <input
            v-model="form.password"
            type="password"
            placeholder="••••••••"
            class="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all outline-none font-semibold text-slate-700"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-95"
        >
          Giriş Yap
        </button>
      </form>

      <!-- Ayırıcı -->
      <div class="relative my-8">
        <div class="absolute inset-0 flex items-center">
          <div class="w-full border-t border-slate-100"></div>
        </div>
        <div
          class="relative flex justify-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-300"
        >
          <span class="bg-white px-4">VEYA</span>
        </div>
      </div>

      <!-- Admin Girişi ve Kayıt -->
      <div class="space-y-4 text-center">
        <button
          @click="quickAdminLogin"
          class="group flex items-center justify-center gap-2 w-full py-4 rounded-2xl border-2 border-slate-100 hover:border-slate-800 hover:bg-slate-800 hover:text-white transition-all font-bold text-slate-600"
        >
          <span class="text-lg">🛡️</span>
          Yönetici Girişi
        </button>

        <p class="text-sm font-medium text-slate-400">
          Hesabınız yok mu?
          <NuxtLink
            to="/register"
            class="text-blue-600 font-black hover:underline underline-offset-4"
            >Hemen Kayıt Ol</NuxtLink
          >
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
const { login } = useApi();
const form = reactive({ tcNo: "", password: "" });

// Hızlı Admin Girişi
// Hızlı Admin Girişi
const quickAdminLogin = () => {
  form.tcNo = "11111111111"; // Burası 'admin'di, veritabanındakiyle aynı yaptık
  form.password = "123456"; // Son verdiğim Hash kodunun şifresi buydu
};

const handleLogin = async () => {
  try {
    const res = await login(form);

    // Token'ı hem cookie'ye hem localStorage'a yazalım (Plugin için)
    const tokenCookie = useCookie("mhrs_token");
    tokenCookie.value = res.data.token;
    localStorage.setItem("mhrs_token", res.data.token);

    // Rol bazlı yönlendirme
    const role = res.data.user.role;
    if (role === "admin") await navigateTo("/admin");
    else if (role === "doctor") await navigateTo("/doctor");
    else await navigateTo("/dashboard");
  } catch (err) {
    alert(err.response?.data?.msg || "Giriş bilgileri hatalı.");
  }
};
</script>
