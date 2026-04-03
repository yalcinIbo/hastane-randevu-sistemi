export const useApi = () => {
  const { $api } = useNuxtApp();

  return {
    // --- Auth İşlemleri ---
    login: (credentials) => $api.post("/auth/login", credentials),
    register: (userData) => $api.post("/auth/register", userData), // Sadece Hastalar

    // YENİ: Sadece Admin'in kullanacağı Doktor Ekleme rotası
    addDoctor: (docData) => $api.post("/auth/add-doctor", docData),

    // --- Randevu İşlemleri ---
    getMyAppointments: () => $api.get("/appointments/me"), // Senin backend rotan buydu
    searchDoctors: (params) => $api.get("/appointments/search", { params }),
    createAppointment: (data) => $api.post("/appointments", data),
    cancelAppointment: (id) => $api.patch(`/appointments/${id}/cancel`),
  };
};
