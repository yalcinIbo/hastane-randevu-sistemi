<template>
  <div class="min-h-screen bg-[#f8fafc] p-4 md:p-10 font-sans text-slate-900">
    <div class="max-w-7xl mx-auto space-y-10">
      <!-- Üst Header & Özet Bilgi -->
      <header
        class="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-200 pb-8 gap-4"
      >
        <div>
          <div class="flex items-center gap-3 mb-2">
            <div
              class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg"
            >
              👨‍⚕️
            </div>
            <h1 class="text-3xl font-black text-slate-800 tracking-tight">
              Doktor Kontrol Merkezi
            </h1>
          </div>
          <p
            class="text-slate-400 font-bold text-xs uppercase tracking-[0.3em] ml-1"
          >
            Sistem Tarihi: {{ new Date().toLocaleDateString("tr-TR") }}
          </p>
        </div>

        <div class="flex gap-3">
          <div
            class="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center"
          >
            <span class="text-[10px] font-black text-slate-400 uppercase"
              >Bekleyen</span
            >
            <span class="text-xl font-black text-indigo-600">{{
              activeAppointments.length
            }}</span>
          </div>
          <button
            @click="fetchList"
            class="bg-indigo-50 text-indigo-600 p-4 rounded-2xl hover:bg-indigo-100 transition-colors"
          >
            <span class="material-symbols-outlined">refresh</span>
          </button>
        </div>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <!-- SOL VE ORTA SÜTUN: RANDEVU AKIŞI -->
        <div class="lg:col-span-8 space-y-12">
          <!-- 🟢 AKTİF RANDEVULAR (SIRADAKİLER) -->
          <section>
            <h2
              class="text-sm font-black text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-3"
            >
              <span class="flex h-3 w-3 relative">
                <span
                  class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
                ></span>
                <span
                  class="relative inline-flex rounded-full h-3 w-3 bg-green-500"
                ></span>
              </span>
              Sıradaki Randevular
            </h2>

            <div v-if="activeAppointments.length > 0" class="space-y-4">
              <div
                v-for="app in activeAppointments"
                :key="app._id"
                class="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md hover:border-indigo-100 transition-all group"
              >
                <div class="flex items-center gap-6">
                  <div
                    class="w-16 h-16 bg-indigo-50 rounded-2xl flex flex-col items-center justify-center font-black text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors"
                  >
                    <span class="text-[10px] opacity-60"
                      >{{ app.date.split(".")[0] }}/{{
                        app.date.split(".")[1]
                      }}</span
                    >
                    <span class="text-lg leading-none mt-1">{{
                      app.time
                    }}</span>
                  </div>
                  <div>
                    <h3 class="text-lg font-black text-slate-800">
                      {{ app.patientId.fullName }}
                    </h3>
                    <div class="flex items-center gap-3 mt-1">
                      <span
                        class="text-[10px] font-bold text-slate-400 uppercase bg-slate-50 px-2 py-0.5 rounded"
                        >TC: {{ app.patientId.tcNo }}</span
                      >
                      <span
                        class="text-[10px] font-bold text-indigo-400 uppercase tracking-widest"
                        >Beklemede</span
                      >
                    </div>
                  </div>
                </div>
                <div class="hidden md:block">
                  <span
                    class="text-xs font-black text-slate-300 uppercase tracking-widest italic"
                    >Hazırlanıyor...</span
                  >
                </div>
              </div>
            </div>
            <div
              v-else
              class="bg-white/50 rounded-[2rem] p-10 text-center border-2 border-dashed border-slate-200"
            >
              <p class="text-slate-400 font-bold italic">
                Şu an bekleyen randevunuz bulunmuyor.
              </p>
            </div>
          </section>

          <!-- ⚪ GEÇMİŞ RANDEVULAR (OTOMATİK PASİF) -->
          <section>
            <h2
              class="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2"
            >
              <span class="material-symbols-outlined text-sm">history</span>
              Tamamlanan / Saati Geçenler
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                v-for="app in pastAppointments"
                :key="app._id"
                class="bg-slate-50 p-5 rounded-2xl border border-slate-100 opacity-50 grayscale flex items-center gap-4 transition-all"
              >
                <div
                  class="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-bold text-xs text-slate-400 shadow-sm"
                >
                  {{ app.time }}
                </div>
                <div>
                  <p class="text-sm font-black text-slate-600">
                    {{ app.patientId.fullName }}
                  </p>
                  <p class="text-[10px] font-bold text-slate-400 uppercase">
                    Süre Doldu
                  </p>
                </div>
              </div>
            </div>
            <p
              v-if="pastAppointments.length === 0"
              class="text-slate-300 text-xs italic ml-2"
            >
              Geçmiş kayıt bulunamadı.
            </p>
          </section>
        </div>

        <!-- 🔴 SAĞ SÜTUN: İPTAL EDİLENLER -->
        <div class="lg:col-span-4">
          <aside
            class="bg-red-50/40 rounded-[2.5rem] p-8 border border-red-100 sticky top-10"
          >
            <h2
              class="text-red-600 font-black text-xs uppercase tracking-widest mb-8 flex items-center gap-3"
            >
              <span class="w-2 h-2 bg-red-500 rounded-full"></span>
              İptal Bildirimleri
            </h2>

            <div v-if="cancelledAppointments.length > 0" class="space-y-4">
              <div
                v-for="app in cancelledAppointments"
                :key="app._id"
                class="bg-white p-5 rounded-2xl border border-red-50 shadow-sm relative overflow-hidden"
              >
                <div
                  class="absolute left-0 top-0 h-full w-1.5 bg-red-500"
                ></div>
                <div class="flex justify-between items-start">
                  <div>
                    <h4 class="font-black text-slate-800 text-sm mb-1">
                      {{ app.patientId.fullName }}
                    </h4>
                    <p class="text-[10px] font-bold text-slate-400">
                      {{ app.date }} tarihinde iptal edildi.
                    </p>
                  </div>
                  <div
                    class="bg-red-100 text-red-600 w-8 h-8 rounded-lg flex items-center justify-center font-black text-[10px]"
                  >
                    {{ app.time.split(":")[0] }}
                  </div>
                </div>
              </div>
            </div>

            <div v-else class="text-center py-16">
              <div class="text-4xl mb-4 opacity-20">📭</div>
              <p class="text-red-300 text-xs font-bold italic tracking-wide">
                Bugün iptal edilen bir randevu yok.
              </p>
            </div>

            <div class="mt-8 pt-6 border-t border-red-100">
              <p
                class="text-[9px] text-red-400 font-bold uppercase leading-relaxed"
              >
                * Hastalar tarafından iptal edilen randevular doktor planlaması
                için burada 24 saat boyunca listelenir.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { getMyAppointments } = useApi();
const appointments = ref([]);

// ZAMAN KONTROLÜ (Tarih + Saat Hassasiyeti)
const isTimePast = (appTime, appDateStr) => {
  const [day, month, year] = appDateStr.split(".").map(Number);
  const [hours, minutes] = appTime.split(":").map(Number);
  const appDate = new Date(year, month - 1, day, hours, minutes);
  return new Date() > appDate;
};

// VERİLERİ ÇEK VE SIRALA
const fetchList = async () => {
  try {
    const res = await getMyAppointments();
    // Gelen veriyi her zaman saate göre sıralı tutalım
    appointments.value = res.data.sort((a, b) => a.time.localeCompare(b.time));
  } catch (err) {
    console.error("Doktor verisi yüklenemedi:", err);
  }
};

// 🟢 AKTİF: İptal edilmemiş ve saati henüz geçmemiş olanlar
const activeAppointments = computed(() => {
  return appointments.value.filter(
    (a) => a.status !== "cancelled" && !isTimePast(a.time, a.date),
  );
});

// ⚪ GEÇMİŞ: İptal edilmemiş ama saati dolmuş olanlar (Otomatik pasif)
const pastAppointments = computed(() => {
  return appointments.value.filter(
    (a) => a.status !== "cancelled" && isTimePast(a.time, a.date),
  );
});

// 🔴 İPTAL EDİLENLER: Backend'den 'cancelled' olarak dönen kayıtlar
const cancelledAppointments = computed(() => {
  return appointments.value.filter((a) => a.status === "cancelled");
});

// Sayfa her açıldığında ve Nuxt Keep-alive kullanıyorsa her dönüldüğünde tazele
onMounted(fetchList);
onActivated(fetchList);
</script>

<style scoped>
/* Google Material Icons için (Eğer projenizde yüklü değilse main.css'e eklemeyi unutmayın) */
@import url("https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200");
</style>
