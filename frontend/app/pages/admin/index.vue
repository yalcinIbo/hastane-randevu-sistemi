<template>
  <div class="min-h-screen bg-slate-50 p-6 md:p-12">
    <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
      <!-- Sol: Doktor Ekleme Formu -->
      <div class="md:col-span-1 space-y-6">
        <div
          class="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100"
        >
          <h2
            class="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2"
          >
            <span>🩺</span> Doktor Tanımla
          </h2>

          <form @submit.prevent="handleSaveDoctor" class="space-y-4">
            <input
              v-model="doc.fullName"
              placeholder="Ad Soyad"
              class="w-full bg-slate-50 p-4 rounded-xl font-bold border-none outline-none focus:ring-2 ring-blue-500"
            />
            <input
              v-model="doc.tcNo"
              placeholder="T.C. No"
              maxlength="11"
              class="w-full bg-slate-50 p-4 rounded-xl font-bold border-none outline-none focus:ring-2 ring-blue-500"
            />

            <select
              v-model="doc.branch"
              class="w-full bg-slate-50 p-4 rounded-xl font-bold border-none"
            >
              <option disabled value="">Branş Seçin</option>
              <option v-for="b in BRANCHES" :key="b" :value="b">{{ b }}</option>
            </select>

            <select
              v-model="doc.city"
              class="w-full bg-slate-50 p-4 rounded-xl font-bold border-none"
            >
              <option v-for="c in CITIES" :key="c.name" :value="c.name">
                {{ c.name }}
              </option>
            </select>

            <select
              v-model="doc.hospital"
              class="w-full bg-slate-50 p-4 rounded-xl font-bold border-none"
            >
              <option v-for="h in selectedHospitals" :key="h" :value="h">
                {{ h }}
              </option>
            </select>

            <input
              v-model="doc.password"
              type="password"
              placeholder="Geçici Şifre"
              class="w-full bg-slate-50 p-4 rounded-xl font-bold border-none outline-none focus:ring-2 ring-blue-500"
            />

            <button
              class="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition"
            >
              Sisteme Kaydet
            </button>
          </form>
        </div>
      </div>

      <!-- Sağ: Bilgilendirme Kartı -->
      <div
        class="md:col-span-2 bg-slate-900 rounded-[2.5rem] p-10 text-white flex flex-col justify-center items-center text-center"
      >
        <div class="text-6xl mb-6">🏥</div>
        <h1 class="text-4xl font-black mb-4 tracking-tight">
          Yönetici Kontrol Paneli
        </h1>
        <p class="text-slate-400 text-lg max-w-md">
          Doktorları şehirlere ve hastanelere göre bu ekrandan atayabilirsiniz.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { CITIES, BRANCHES } from "~/utils/constants";
const { addDoctor } = useApi();

const doc = reactive({
  fullName: "",
  tcNo: "",
  password: "",
  branch: "",
  city: "Şanlıurfa",
  hospital: "",
  role: "doctor",
});

const selectedHospitals = computed(() => {
  return CITIES.find((c) => c.name === doc.city)?.hospitals || [];
});

const handleSaveDoctor = async () => {
  try {
    await addDoctor(doc);
    alert("Doktor başarıyla eklendi.");
    Object.assign(doc, { fullName: "", tcNo: "", password: "", branch: "" });
  } catch (err) {
    alert("Yetkiniz yok veya hata oluştu.");
  }
};
</script>
