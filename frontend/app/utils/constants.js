// app/utils/constants.js

export const CITIES = [
  {
    name: "Adana",
    hospitals: [
      "Adana Şehir Eğitim ve Araştırma Hastanesi",
      "Seyhan Devlet Hastanesi",
      "Çukurova Devlet Hastanesi",
    ],
  },
  {
    name: "Adıyaman",
    hospitals: [
      "Adıyaman Eğitim ve Araştırma Hastanesi",
      "Kahta Devlet Hastanesi",
    ],
  },
  {
    name: "Afyonkarahisar",
    hospitals: ["Afyonkarahisar Devlet Hastanesi", "Sandıklı Devlet Hastanesi"],
  },
  {
    name: "Ağrı",
    hospitals: [
      "Ağrı Eğitim ve Araştırma Hastanesi",
      "Patnos Devlet Hastanesi",
    ],
  },
  {
    name: "Amasya",
    hospitals: [
      "Amasya Sabuncuoğlu Şerefeddin E.A.H.",
      "Merzifon Devlet Hastanesi",
    ],
  },
  {
    name: "Ankara",
    hospitals: [
      "Ankara Bilkent Şehir Hastanesi",
      "Ankara Etlik Şehir Hastanesi",
      "Gülhane Eğitim ve Araştırma Hastanesi",
      "Ankara Eğitim ve Araştırma Hastanesi",
    ],
  },
  {
    name: "Antalya",
    hospitals: [
      "Antalya Şehir Hastanesi",
      "Antalya Eğitim ve Araştırma Hastanesi",
      "Alanya Alaaddin Keykubat E.A.H.",
    ],
  },
  {
    name: "Artvin",
    hospitals: ["Artvin Devlet Hastanesi", "Hopa Devlet Hastanesi"],
  },
  {
    name: "Aydın",
    hospitals: [
      "Aydın Atatürk Devlet Hastanesi",
      "Aydın Kadın Doğum ve Çocuk Hastalıkları Hastanesi",
    ],
  },
  {
    name: "Balıkesir",
    hospitals: [
      "Balıkesir Atatürk Şehir Hastanesi",
      "Bandırma Eğitim ve Araştırma Hastanesi",
    ],
  },
  {
    name: "Bilecik",
    hospitals: [
      "Bilecik Eğitim ve Araştırma Hastanesi",
      "Bozüyük Devlet Hastanesi",
    ],
  },
  {
    name: "Bingöl",
    hospitals: ["Bingöl Devlet Hastanesi", "Genç Devlet Hastanesi"],
  },
  {
    name: "Bitlis",
    hospitals: ["Bitlis Devlet Hastanesi", "Tatvan Devlet Hastanesi"],
  },
  {
    name: "Bolu",
    hospitals: [
      "Bolu İzzet Baysal Devlet Hastanesi",
      "Gerede Devlet Hastanesi",
    ],
  },
  {
    name: "Burdur",
    hospitals: ["Burdur Devlet Hastanesi", "Bucak Devlet Hastanesi"],
  },
  {
    name: "Bursa",
    hospitals: [
      "Bursa Şehir Hastanesi",
      "Bursa Yüksek İhtisas E.A.H.",
      "Çekirge Devlet Hastanesi",
    ],
  },
  {
    name: "Çanakkale",
    hospitals: ["Çanakkale Mehmet Akif Ersoy Devlet Hastanesi"],
  },
  { name: "Çankırı", hospitals: ["Çankırı Devlet Hastanesi"] },
  {
    name: "Çorum",
    hospitals: ["Çorum Erol Olçok Eğitim ve Araştırma Hastanesi"],
  },
  {
    name: "Denizli",
    hospitals: [
      "Denizli Servergazi Devlet Hastanesi",
      "Denizli Devlet Hastanesi",
    ],
  },
  {
    name: "Diyarbakır",
    hospitals: [
      "Diyarbakır Gazi Yaşargil E.A.H.",
      "Diyarbakır Kadın Doğum ve Çocuk Hastalıkları Hastanesi",
    ],
  },
  { name: "Edirne", hospitals: ["Edirne Sultan 1. Murat Devlet Hastanesi"] },
  { name: "Elazığ", hospitals: ["Elazığ Fethi Sekin Şehir Hastanesi"] },
  { name: "Erzincan", hospitals: ["Erzincan Mengücek Gazi E.A.H."] },
  {
    name: "Erzurum",
    hospitals: [
      "Erzurum Şehir Hastanesi",
      "Erzurum Bölge Eğitim ve Araştırma Hastanesi",
    ],
  },
  {
    name: "Eskişehir",
    hospitals: [
      "Eskişehir Şehir Hastanesi",
      "Eskişehir Yunus Emre Devlet Hastanesi",
    ],
  },
  {
    name: "Gaziantep",
    hospitals: [
      "Gaziantep Şehir Hastanesi",
      "Gaziantep Dr. Ersin Arslan E.A.H.",
      "25 Aralık Devlet Hastanesi",
    ],
  },
  { name: "Giresun", hospitals: ["Giresun Eğitim ve Araştırma Hastanesi"] },
  { name: "Gümüşhane", hospitals: ["Gümüşhane Devlet Hastanesi"] },
  {
    name: "Hakkari",
    hospitals: ["Hakkari Devlet Hastanesi", "Yüksekova Devlet Hastanesi"],
  },
  {
    name: "Hatay",
    hospitals: [
      "Hatay Eğitim ve Araştırma Hastanesi",
      "İskenderun Devlet Hastanesi",
    ],
  },
  {
    name: "Isparta",
    hospitals: ["Isparta Şehir Hastanesi", "Isparta Devlet Hastanesi"],
  },
  {
    name: "Mersin",
    hospitals: [
      "Mersin Şehir Hastanesi",
      "Tarsus Devlet Hastanesi",
      "Toros Devlet Hastanesi",
    ],
  },
  {
    name: "İstanbul",
    hospitals: [
      "Başakşehir Çam ve Sakura Şehir Hastanesi",
      "Kartal Lütfi Kırdar E.A.H.",
      "Prof. Dr. Cemil Taşcıoğlu Şehir Hastanesi",
      "Bakırköy Dr. Sadi Konuk E.A.H.",
    ],
  },
  {
    name: "İzmir",
    hospitals: [
      "İzmir Bayraklı Şehir Hastanesi",
      "İzmir Atatürk Eğitim ve Araştırma Hastanesi",
      "Tepecik Eğitim ve Araştırma Hastanesi",
    ],
  },
  { name: "Kars", hospitals: ["Kars Harakani Devlet Hastanesi"] },
  { name: "Kastamonu", hospitals: ["Kastamonu Eğitim ve Araştırma Hastanesi"] },
  {
    name: "Kayseri",
    hospitals: [
      "Kayseri Şehir Hastanesi",
      "Kayseri Eğitim ve Araştırma Hastanesi",
    ],
  },
  {
    name: "Kırklareli",
    hospitals: ["Kırklareli Eğitim ve Araştırma Hastanesi"],
  },
  { name: "Kırşehir", hospitals: ["Kırşehir Eğitim ve Araştırma Hastanesi"] },
  {
    name: "Kocaeli",
    hospitals: [
      "Kocaeli Şehir Hastanesi",
      "Kocaeli Devlet Hastanesi",
      "Gebze Fatih Devlet Hastanesi",
    ],
  },
  {
    name: "Konya",
    hospitals: [
      "Konya Şehir Hastanesi",
      "Konya Numune Hastanesi",
      "Konya Eğitim ve Araştırma Hastanesi",
    ],
  },
  {
    name: "Kütahya",
    hospitals: ["Kütahya Şehir Hastanesi", "Kütahya Evliya Çelebi E.A.H."],
  },
  {
    name: "Malatya",
    hospitals: [
      "Malatya Eğitim ve Araştırma Hastanesi",
      "Yeşilyurt Hasan Çalık Devlet Hastanesi",
    ],
  },
  {
    name: "Manisa",
    hospitals: [
      "Manisa Şehir Hastanesi",
      "Manisa Merkez Efendi Devlet Hastanesi",
    ],
  },
  {
    name: "Kahramanmaraş",
    hospitals: ["Kahramanmaraş Necip Fazıl Şehir Hastanesi"],
  },
  {
    name: "Mardin",
    hospitals: [
      "Mardin Eğitim ve Araştırma Hastanesi",
      "Kızıltepe Devlet Hastanesi",
    ],
  },
  {
    name: "Muğla",
    hospitals: [
      "Muğla Eğitim ve Araştırma Hastanesi",
      "Fethiye Devlet Hastanesi",
    ],
  },
  { name: "Muş", hospitals: ["Muş Devlet Hastanesi"] },
  { name: "Nevşehir", hospitals: ["Nevşehir Devlet Hastanesi"] },
  { name: "Niğde", hospitals: ["Niğde Ömer Halisdemir E.A.H."] },
  {
    name: "Ordu",
    hospitals: ["Ordu Eğitim ve Araştırma Hastanesi", "Ünye Devlet Hastanesi"],
  },
  {
    name: "Rize",
    hospitals: ["Rize Eğitim ve Araştırma Hastanesi", "Rize Devlet Hastanesi"],
  },
  {
    name: "Sakarya",
    hospitals: [
      "Sakarya Eğitim ve Araştırma Hastanesi",
      "Hendek Devlet Hastanesi",
    ],
  },
  {
    name: "Samsun",
    hospitals: [
      "Samsun Eğitim ve Araştırma Hastanesi",
      "Samsun Gazi Devlet Hastanesi",
    ],
  },
  { name: "Siirt", hospitals: ["Siirt Eğitim ve Araştırma Hastanesi"] },
  { name: "Sinop", hospitals: ["Sinop Atatürk Devlet Hastanesi"] },
  {
    name: "Sivas",
    hospitals: ["Sivas Numune Hastanesi", "Sivas Devlet Hastanesi"],
  },
  {
    name: "Tekirdağ",
    hospitals: [
      "Tekirdağ Dr. İsmail Fehmi Cumalıoğlu Şehir Hastanesi",
      "Çorlu Devlet Hastanesi",
    ],
  },
  {
    name: "Tokat",
    hospitals: ["Tokat Devlet Hastanesi", "Erbaa Devlet Hastanesi"],
  },
  {
    name: "Trabzon",
    hospitals: [
      "Trabzon Kanuni Eğitim ve Araştırma Hastanesi",
      "Akçaabat Haçkalı Baba Devlet Hastanesi",
    ],
  },
  { name: "Tunceli", hospitals: ["Tunceli Devlet Hastanesi"] },
  {
    name: "Şanlıurfa",
    hospitals: [
      "Mehmet Akif İnan Eğitim ve Araştırma Hastanesi",
      "Şanlıurfa Eyyübiye Devlet Hastanesi",
      "Şanlıurfa Balıklıgöl Devlet Hastanesi",
    ],
  },
  { name: "Uşak", hospitals: ["Uşak Eğitim ve Araştırma Hastanesi"] },
  {
    name: "Van",
    hospitals: [
      "Van Eğitim ve Araştırma Hastanesi",
      "Van İpekyolu Devlet Hastanesi",
    ],
  },
  { name: "Yozgat", hospitals: ["Yozgat Şehir Hastanesi"] },
  { name: "Zonguldak", hospitals: ["Zonguldak Atatürk Devlet Hastanesi"] },
  { name: "Aksaray", hospitals: ["Aksaray Eğitim ve Araştırma Hastanesi"] },
  { name: "Bayburt", hospitals: ["Bayburt Devlet Hastanesi"] },
  { name: "Karaman", hospitals: ["Karaman Eğitim ve Araştırma Hastanesi"] },
  { name: "Kırıkkale", hospitals: ["Kırıkkale Yüksek İhtisas Hastanesi"] },
  {
    name: "Batman",
    hospitals: [
      "Batman Eğitim ve Araştırma Hastanesi",
      "Batman İluh Devlet Hastanesi",
    ],
  },
  {
    name: "Şırnak",
    hospitals: ["Şırnak Devlet Hastanesi", "Cizre Devlet Hastanesi"],
  },
  { name: "Bartın", hospitals: ["Bartın Devlet Hastanesi"] },
  { name: "Ardahan", hospitals: ["Ardahan Devlet Hastanesi"] },
  { name: "Iğdır", hospitals: ["Iğdır Devlet Hastanesi"] },
  { name: "Yalova", hospitals: ["Yalova Eğitim ve Araştırma Hastanesi"] },
  { name: "Karabük", hospitals: ["Karabük Eğitim ve Araştırma Hastanesi"] },
  { name: "Kilis", hospitals: ["Kilis Devlet Hastanesi"] },
  { name: "Osmaniye", hospitals: ["Osmaniye Devlet Hastanesi"] },
  { name: "Düzce", hospitals: ["Düzce Atatürk Devlet Hastanesi"] },
];

export const BRANCHES = [
  "Dahiliye (İç Hastalıkları)",
  "Göz Hastalıkları",
  "Kulak Burun Boğaz (KBB)",
  "Kardiyoloji",
  "Nöroloji",
  "Ortopedi ve Travmatoloji",
  "Çocuk Sağlığı ve Hastalıkları",
  "Genel Cerrahi",
  "Kadın Hastalıkları ve Doğum",
  "Dermatoloji (Cildiye)",
  "Psikiyatri",
  "Üroloji",
  "Göğüs Hastalıkları",
  "Fiziksel Tıp ve Rehabilitasyon",
];
