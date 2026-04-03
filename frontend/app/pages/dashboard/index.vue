<template>
  <div class="min-h-screen bg-slate-50 p-4 md:p-10 font-sans text-slate-900">
    <div class="max-w-5xl mx-auto space-y-10">
      <!-- 💡 BİLGİLENDİRME PANELİ -->
      <div
        class="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-2xl shadow-sm"
      >
        <div class="flex items-start gap-4">
          <span class="text-2xl">💡</span>
          <div>
            <h3
              class="font-black text-indigo-900 uppercase text-xs tracking-widest"
            >
              Randevu Yönetim Rehberi
            </h3>
            <ul
              class="text-indigo-800 text-sm font-medium mt-2 list-disc list-inside space-y-1"
            >
              <li>
                İptal edilen randevulardan sonra yeni bir kayıt için
                <strong>7 gün</strong> beklemeniz gerekir.
              </li>
              <li>
                Süresi geçen randevular otomatik olarak
                <strong>Tamamlanan</strong> listesine aktarılır.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Üst Karşılama Alanı -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h1 class="text-3xl font-black text-slate-800">
            Sağlıklı Günler, İbrahim 👋
          </h1>
          <p class="text-slate-500 font-medium mt-1">
            Bugün senin için ne yapabiliriz?
          </p>
        </div>
        <NuxtLink
          to="/appointments/new"
          class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-200 transition-all flex items-center gap-2 group"
        >
          <span class="text-xl group-hover:rotate-90 transition-transform"
            >+</span
          >
          Yeni Randevu Al
        </NuxtLink>
      </div>

      <!-- İstatistik Kartları -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          class="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm"
        >
          <p class="text-slate-400 font-bold text-xs uppercase tracking-widest">
            Aktif
          </p>
          <h3 class="text-3xl font-black text-blue-600 mt-2">
            {{ activeApps.length }}
          </h3>
        </div>
        <div
          class="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm opacity-80"
        >
          <p class="text-slate-400 font-bold text-xs uppercase tracking-widest">
            Tamamlanan
          </p>
          <h3 class="text-3xl font-black text-slate-800 mt-2">
            {{ pastApps.length }}
          </h3>
        </div>
        <div
          class="bg-red-50 p-6 rounded-[2rem] border border-red-100 text-red-600"
        >
          <p class="text-red-400 font-bold text-xs uppercase tracking-widest">
            İptal Edilen
          </p>
          <h3 class="text-3xl font-black mt-2">{{ cancelledApps.length }}</h3>
        </div>
      </div>

      <!-- 🟢 YAKLAŞAN RANDEVULAR -->
      <section>
        <h2
          class="text-xl font-black text-slate-800 mb-6 ml-2 flex items-center gap-2"
        >
          <span class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          Yaklaşan Randevuların
        </h2>
        <div v-if="activeApps.length > 0" class="space-y-4">
          <div
            v-for="app in activeApps"
            :key="app._id"
            class="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 hover:shadow-md transition-all"
          >
            <div class="flex items-center gap-6">
              <div
                class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl"
              >
                🩺
              </div>
              <div>
                <h4 class="font-black text-slate-800 text-lg">
                  {{ app.doctorId?.fullName }}
                </h4>
                <p class="text-blue-600 font-bold text-sm">
                  {{ app.doctorId?.branch }}
                </p>
                <p class="text-slate-400 text-xs mt-1">{{ app.hospital }}</p>
              </div>
            </div>

            <div class="flex items-center gap-6">
              <div class="text-center md:text-right">
                <p
                  class="text-[10px] font-black text-slate-400 uppercase tracking-tighter"
                >
                  Randevu Saati
                </p>
                <p class="font-bold text-slate-700">
                  {{ app.date }} - {{ app.time }}
                </p>
              </div>
              <button
                @click="cancelApp(app._id)"
                class="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white px-6 py-3 rounded-xl font-bold transition-all text-sm"
              >
                İptal Et
              </button>
            </div>
          </div>
        </div>
        <div
          v-else
          class="bg-white rounded-[2.5rem] p-12 text-center border-2 border-dashed border-slate-200 text-slate-400 font-bold"
        >
          Yakın zamanda randevunuz bulunmuyor.
        </div>
      </section>

      <!-- 🔴 İPTAL EDİLENLER -->
      <section v-if="cancelledApps.length > 0">
        <h2 class="text-xl font-black text-red-400 mb-6 ml-2">
          İptal Edilen Kayıtlar
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="app in cancelledApps"
            :key="app._id"
            class="bg-white p-4 rounded-2xl border border-red-50 opacity-70 flex justify-between items-center"
          >
            <div class="flex items-center gap-4">
              <span class="text-xl">❌</span>
              <div>
                <p class="font-bold text-slate-700 text-sm">
                  {{ app.doctorId?.fullName }}
                </p>
                <p class="text-[10px] font-bold text-red-400 uppercase">
                  {{ app.date }} - Randevu İptal Edildi
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ⚪ GEÇMİŞ RANDEVULAR -->
      <section v-if="pastApps.length > 0">
        <h2 class="text-xl font-black text-slate-400 mb-6 ml-2">
          Geçmiş Randevular
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="app in pastApps"
            :key="app._id"
            class="bg-white p-4 rounded-2xl border border-slate-100 opacity-60 flex justify-between items-center grayscale"
          >
            <div class="flex items-center gap-4">
              <span class="text-xl">✅</span>
              <div>
                <p class="font-bold text-slate-700 text-sm">
                  {{ app.doctorId?.fullName }}
                </p>
                <p class="text-[10px] font-bold text-slate-400 uppercase">
                  {{ app.date }} tarihinde tamamlandı
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
// updateAppointment'ı buradan sildik
const { getMyAppointments, cancelAppointment } = useApi();
const appointments = ref([]);

// isModalOpen, selectedApp, updateForm ve timeSlots tamamen silindi

const fetchApps = async () => {
  try {
    const res = await getMyAppointments();
    appointments.value = res.data?.data || res.data || [];
  } catch (err) {
    console.error("Hata:", err);
  }
};

const isTimePast = (time, dateStr) => {
  if (!time || !dateStr) return false;
  const separator = dateStr.includes(".") ? "." : "-";
  const parts = dateStr.split(separator).map(Number);
  let d, m, y;
  if (parts[0] > 1000) {
    [y, m, d] = parts;
  } else {
    [d, m, y] = parts;
  }
  const [hours, minutes] = time.split(":").map(Number);
  const appDate = new Date(y, m - 1, d, hours, minutes);
  return new Date() > appDate;
};

// Filtrelemeler (Aynen kalıyor)
const activeApps = computed(() =>
  appointments.value.filter(
    (a) => a.status !== "cancelled" && !isTimePast(a.time, a.date),
  ),
);
const pastApps = computed(() =>
  appointments.value.filter(
    (a) => a.status !== "cancelled" && isTimePast(a.time, a.date),
  ),
);
const cancelledApps = computed(() =>
  appointments.value.filter((a) => a.status === "cancelled"),
);

const cancelApp = async (id) => {
  if (
    confirm(
      "Bu randevuyu iptal etmek istediğinize emin misiniz? (7 gün engel alırsınız)",
    )
  ) {
    try {
      await cancelAppointment(id);
      await fetchApps();
    } catch (err) {
      alert("Hata oluştu.");
    }
  }
};

onMounted(fetchApps);
</script>
