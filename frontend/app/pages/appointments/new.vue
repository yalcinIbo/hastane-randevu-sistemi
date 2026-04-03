<template>
  <div class="min-h-screen bg-[#fcfdfe] p-6 md:p-12 font-sans text-slate-800">
    <div class="max-w-4xl mx-auto">
      <!-- ⏳ ENGEL KONTROLÜ (7 Gün Kuralı) -->
      <div
        v-if="isRestricted"
        class="bg-white rounded-[3rem] p-16 text-center shadow-2xl border border-red-50"
      >
        <div class="text-7xl mb-6">⏳</div>
        <h2 class="text-3xl font-black text-slate-800 mb-4">Süreniz Dolmadı</h2>
        <p class="text-slate-500 font-medium mb-8">
          İptal kuralı gereği 7 gün beklemeniz gerekmektedir.
        </p>
        <NuxtLink
          to="/dashboard"
          class="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold"
          >Panele Dön</NuxtLink
        >
      </div>

      <div v-else>
        <header class="mb-12">
          <NuxtLink
            to="/dashboard"
            class="text-blue-600 font-bold flex items-center gap-2 mb-4"
            >← Geri Dön</NuxtLink
          >
          <h1 class="text-4xl font-black tracking-tight italic">
            Randevu Sihirbazı
          </h1>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <!-- Sol Menü (Adımlar) -->
          <div class="md:col-span-1 space-y-4">
            <div
              v-for="(s, i) in ['Konum', 'Branş', 'Tarih', 'Doktor', 'Saat']"
              :key="i"
              :class="[
                'p-4 rounded-2xl font-bold text-xs transition-all border-2',
                currentStep === i + 1
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
                  : 'bg-white text-slate-300 border-slate-100',
              ]"
            >
              {{ i + 1 }}. {{ s }}
            </div>
          </div>

          <!-- Sağ Form Alanı -->
          <div
            class="md:col-span-3 bg-white rounded-[3rem] p-10 shadow-2xl shadow-blue-50 border border-slate-50"
          >
            <!-- Adım 1: Konum -->
            <div v-if="currentStep === 1" class="space-y-6">
              <h2 class="text-2xl font-black">Nereye gitmek istersiniz?</h2>
              <select
                v-model="form.city"
                class="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none ring-blue-50 focus:ring-4 transition-all"
              >
                <option v-for="c in CITIES" :key="c.name">{{ c.name }}</option>
              </select>
              <select
                v-model="form.hospital"
                class="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none ring-blue-50 focus:ring-4 transition-all"
              >
                <option v-for="h in hospitals" :key="h">{{ h }}</option>
              </select>
              <button
                @click="currentStep = 2"
                :disabled="!form.hospital"
                class="w-full bg-slate-900 text-white py-5 rounded-2xl font-black disabled:opacity-30"
              >
                Branş Seç →
              </button>
            </div>

            <!-- Adım 2: Branş -->
            <div v-if="currentStep === 2" class="space-y-6">
              <h2 class="text-2xl font-black">Branş seçiniz</h2>
              <div class="grid grid-cols-2 gap-4">
                <button
                  v-for="b in BRANCHES"
                  :key="b"
                  @click="
                    form.branch = b;
                    currentStep = 3;
                  "
                  :class="[
                    'p-4 rounded-2xl font-bold border-2 transition-all',
                    form.branch === b
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-slate-50',
                  ]"
                >
                  {{ b }}
                </button>
              </div>
              <button
                @click="currentStep = 1"
                class="text-slate-400 font-bold w-full underline text-xs"
              >
                Geri
              </button>
            </div>

            <!-- Adım 3: Tarih Seçimi (YENİ!) -->
            <div v-if="currentStep === 3" class="space-y-6">
              <h2 class="text-2xl font-black">Hangi gün?</h2>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                <button
                  v-for="date in nextSevenDays"
                  :key="date"
                  @click="
                    form.date = date;
                    fetchDoctors();
                  "
                  :class="[
                    'p-4 rounded-2xl font-bold border-2 transition-all text-sm',
                    form.date === date
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-slate-50 hover:border-slate-200',
                  ]"
                >
                  {{ date }}
                </button>
              </div>
              <button
                @click="currentStep = 2"
                class="text-slate-400 font-bold w-full underline text-xs"
              >
                Geri
              </button>
            </div>

            <!-- Adım 4: Doktor -->
            <div v-if="currentStep === 4" class="space-y-6">
              <h2 class="text-2xl font-black">Hekim seçiniz</h2>
              <div v-if="doctors.length > 0" class="grid gap-3">
                <div
                  v-for="d in doctors"
                  :key="d._id"
                  @click="
                    form.doctorId = d._id;
                    currentStep = 5;
                  "
                  class="p-5 rounded-2xl border-2 border-slate-50 hover:border-blue-600 cursor-pointer flex items-center gap-4 transition-all"
                >
                  <div
                    class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"
                  >
                    👨‍⚕️
                  </div>
                  <span class="font-black">{{ d.fullName }}</span>
                </div>
              </div>
              <p v-else class="text-red-500 font-bold text-center py-10">
                Seçilen tarihte doktor bulunamadı.
              </p>
              <button
                @click="currentStep = 3"
                class="text-slate-400 font-bold w-full underline text-xs"
              >
                Geri
              </button>
            </div>

            <!-- Adım 5: Saat -->
            <div v-if="currentStep === 5" class="space-y-6">
              <h2 class="text-2xl font-black">Saat seçiniz</h2>
              <div class="grid grid-cols-4 gap-3">
                <button
                  v-for="time in availableTimes"
                  :key="time"
                  @click="
                    form.time = time;
                    saveAppointment();
                  "
                  class="p-4 rounded-xl bg-slate-50 font-bold hover:bg-blue-600 hover:text-white transition-all"
                >
                  {{ time }}
                </button>
              </div>
              <button
                @click="currentStep = 4"
                class="text-slate-400 font-bold w-full underline text-xs"
              >
                Geri
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { CITIES, BRANCHES } from "~/utils/constants";
const { searchDoctors, createAppointment, getUserProfile } = useApi();

const currentStep = ref(1);
const doctors = ref([]);
const isRestricted = ref(false);
const availableTimes = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
];

const form = reactive({
  city: "Şanlıurfa",
  hospital: "",
  branch: "",
  doctorId: "",
  date: "", // Artık kullanıcı seçecek
  time: "",
});

// 📅 ÖNÜMÜZDEKİ 7 GÜNÜ HESAPLA
const nextSevenDays = computed(() => {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d.toLocaleDateString("tr-TR"));
  }
  return days;
});

onMounted(async () => {
  const res = await getUserProfile();
  if (res.data?.lastCancellationDate) {
    const diffDays =
      (new Date() - new Date(res.data.lastCancellationDate)) /
      (1000 * 60 * 60 * 24);
    if (diffDays < 7) isRestricted.value = true;
  }
});

const hospitals = computed(
  () => CITIES.find((c) => c.name === form.city)?.hospitals || [],
);

const fetchDoctors = async () => {
  const res = await searchDoctors({
    city: form.city,
    hospital: form.hospital,
    branch: form.branch,
  });
  doctors.value = res.data;
  currentStep.value = 4; // Tarih seçilince doktora geç
};

const saveAppointment = async () => {
  try {
    await createAppointment(form);
    alert("Randevunuz Başarıyla Oluşturuldu!");
    navigateTo("/dashboard");
  } catch (err) {
    alert(err.response?.data?.msg || "Hata oluştu.");
  }
};
</script>
