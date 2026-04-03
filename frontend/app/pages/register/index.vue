<template>
  <div class="min-h-screen bg-white flex flex-col md:flex-row font-sans">
    <!-- Sol Taraf: Görsel ve Bilgi -->
    <div
      class="hidden md:flex md:w-1/3 bg-blue-600 p-12 text-white flex-col justify-between"
    >
      <div class="text-4xl font-black italic">H</div>
      <div>
        <h2 class="text-4xl font-bold leading-tight">
          Sağlıklı Günler <br />
          İçin Üye Olun.
        </h2>
        <p class="mt-4 text-blue-100 font-medium">
          Randevularınızı yönetmek artık çok daha kolay.
        </p>
      </div>
      <p class="text-xs text-blue-200">© 2026 Urfa Sağlık Sistemi</p>
    </div>

    <!-- Sağ Taraf: Form -->
    <div class="flex-1 flex items-center justify-center p-8 overflow-y-auto">
      <div class="max-w-md w-full space-y-8">
        <div>
          <h1 class="text-3xl font-black text-slate-800">Hesap Oluştur</h1>
          <p class="text-slate-400 font-medium">
            Lütfen bilgilerinizi eksiksiz doldurun.
          </p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-500 uppercase ml-2"
                >T.C. No</label
              >
              <input
                v-model="form.tcNo"
                maxlength="11"
                class="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold"
              />
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-500 uppercase ml-2"
                >Telefon</label
              >
              <input
                v-model="form.phoneNumber"
                placeholder="05XX"
                class="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold"
              />
            </div>
          </div>

          <div class="space-y-1">
            <label class="text-xs font-bold text-slate-500 uppercase ml-2"
              >Ad Soyad</label
            >
            <input
              v-model="form.fullName"
              class="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-500 uppercase ml-2"
                >Şehir</label
              >
              <select
                v-model="form.city"
                class="w-full bg-slate-50 p-4 rounded-2xl font-bold appearance-none"
              >
                <option v-for="c in CITIES" :key="c.name" :value="c.name">
                  {{ c.name }}
                </option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-500 uppercase ml-2"
                >Şifre</label
              >
              <input
                v-model="form.password"
                type="password"
                class="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold"
              />
            </div>
          </div>

          <button
            class="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl shadow-xl transition hover:bg-black active:scale-95"
          >
            Kayıt Ol ve Giriş Yap
          </button>
        </form>

        <p class="text-center font-bold text-slate-400">
          Zaten üye misiniz?
          <NuxtLink to="/" class="text-blue-600">Giriş Yap</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { CITIES } from "~/utils/constants";
const { register } = useApi();

const form = reactive({
  tcNo: "",
  fullName: "",
  phoneNumber: "",
  city: "Şanlıurfa",
  hospital: "Mehmet Akif İnan Eğitim ve Araştırma Hastanesi", // Default
  password: "",
  role: "patient",
});

const handleRegister = async () => {
  try {
    await register(form);
    alert("Kayıt başarılı! Şimdi giriş yapabilirsiniz.");
    await navigateTo("/");
  } catch (err) {
    alert("Hata: Bilgileri kontrol edin.");
  }
};
</script>
