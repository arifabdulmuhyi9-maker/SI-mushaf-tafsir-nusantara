// Data sample - mudah dikembangkan dengan menambah surah lain
const quranData = {
  surahs: [
    {
      number: 1,
      name: "Al-Fatihah",
      nameArabic: "الفاتحة",
      type: "Makkiyah",
      ayahCount: 7,
      ayahs: [
        {
          number: 1,
          arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
          translation: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.",
          tafsir: {
            azhar: "Ayat ini adalah basmalah yang menjadi pembuka setiap surah (kecuali At-Taubah). Hamka menjelaskan bahwa menyebut nama Allah di awal segala perbuatan adalah adab yang mulia, dan sifat Rahman serta Rahim menunjukkan kasih sayang Allah yang meliputi seluruh makhluk.",
            misbah: "Quraish Shihab menjelaskan bahwa basmalah mengandung makna permohonan keberkahan dan pengakuan bahwa segala sesuatu dimulai dengan menyebut nama Allah. Rahman mencakup kasih sayang di dunia, sedangkan Rahim lebih kepada kasih sayang di akhirat.",
            kemenag: "Menurut Tafsir Kemenag, ayat ini mengajarkan umat Islam untuk selalu memulai aktivitas dengan menyebut nama Allah. Sifat Rahman (Maha Pengasih) dan Rahim (Maha Penyayang) menunjukkan bahwa Allah adalah sumber segala kasih sayang."
          }
        },
        {
          number: 2,
          arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
          translation: "Segala puji bagi Allah, Tuhan seluruh alam.",
          tafsir: {
            azhar: "Hamka menekankan bahwa pujian hanya layak ditujukan kepada Allah sebagai Rabb (Pemelihara) seluruh alam. Ini adalah pengakuan atas segala nikmat dan kekuasaan-Nya.",
            misbah: "Al-Misbah menjelaskan bahwa alhamdulillah adalah pujian yang sempurna kepada Allah. Kata 'Rabb' menunjukkan pemeliharaan, pendidikan, dan pengaturan Allah terhadap seluruh ciptaan.",
            kemenag: "Tafsir Kemenag menyatakan bahwa segala bentuk pujian hanya milik Allah semata sebagai Tuhan yang memelihara seluruh alam semesta."
          }
        },
        {
          number: 3,
          arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
          translation: "Yang Maha Pengasih, Maha Penyayang.",
          tafsir: {
            azhar: "Hamka kembali menegaskan sifat kasih sayang Allah yang tidak terbatas.",
            misbah: "Pengulangan sifat ini untuk menekankan betapa besarnya kasih sayang Allah.",
            kemenag: "Penegasan kembali sifat Rahman dan Rahim Allah."
          }
        },
        {
          number: 4,
          arabic: "مَالِكِ يَوْمِ الدِّينِ",
          translation: "Pemilik hari pembalasan.",
          tafsir: {
            azhar: "Hamka menjelaskan bahwa Allah adalah pemilik mutlak hari kiamat dan hari pembalasan.",
            misbah: "Ayat ini mengingatkan bahwa segala amal akan dihisab pada hari akhir.",
            kemenag: "Allah adalah satu-satunya pemilik dan penguasa pada hari pembalasan."
          }
        },
        {
          number: 5,
          arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
          translation: "Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan.",
          tafsir: {
            azhar: "Ini adalah inti dari tauhid ibadah dan isti'anah menurut Hamka.",
            misbah: "Ayat ini menunjukkan pengkhususan ibadah dan permintaan tolong hanya kepada Allah.",
            kemenag: "Pengakuan bahwa hanya Allah yang berhak disembah dan dimintai pertolongan."
          }
        },
        {
          number: 6,
          arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
          translation: "Tunjukilah kami jalan yang lurus,",
          tafsir: {
            azhar: "Doa memohon hidayah kepada jalan yang benar.",
            misbah: "Permohonan agar selalu berada di jalan yang lurus.",
            kemenag: "Doa untuk mendapatkan petunjuk jalan yang benar."
          }
        },
        {
          number: 7,
          arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
          translation: "(yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat.",
          tafsir: {
            azhar: "Hamka menjelaskan perbedaan antara orang yang mendapat nikmat, yang dimurkai, dan yang sesat.",
            misbah: "Penjelasan tentang siapa yang dimaksud dengan tiga kelompok tersebut.",
            kemenag: "Jalan yang dimohon adalah jalan orang-orang yang mendapat nikmat, bukan yang dimurkai atau sesat."
          }
        }
      ]
    },
    {
      number: 112,
      name: "Al-Ikhlas",
      nameArabic: "الإخلاص",
      type: "Makkiyah",
      ayahCount: 4,
      ayahs: [
        {
          number: 1,
          arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
          translation: "Katakanlah (Muhammad), “Dialah Allah, Yang Maha Esa.",
          tafsir: {
            azhar: "Surah yang sangat agung tentang keesaan Allah menurut Hamka.",
            misbah: "Penegasan tauhid yang murni.",
            kemenag: "Perintah untuk menyatakan bahwa Allah adalah Esa."
          }
        },
        {
          number: 2,
          arabic: "اللَّهُ الصَّمَدُ",
          translation: "Allah tempat meminta segala sesuatu.",
          tafsir: {
            azhar: "Allah adalah tempat bergantung seluruh makhluk.",
            misbah: "Sifat Allah yang tidak membutuhkan apa pun.",
            kemenag: "Allah adalah tempat bergantung segala sesuatu."
          }
        },
        {
          number: 3,
          arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
          translation: "(Dia) tidak beranak dan tidak pula diperanakkan.",
          tafsir: {
            azhar: "Penolakan terhadap keyakinan bahwa Allah punya anak.",
            misbah: "Allah tidak beranak dan tidak diperanakkan.",
            kemenag: "Allah tidak beranak dan tidak diperanakkan."
          }
        },
        {
          number: 4,
          arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
          translation: "Dan tidak ada sesuatu yang setara dengan Dia.”",
          tafsir: {
            azhar: "Tidak ada yang setara dengan Allah.",
            misbah: "Keunikan dan kesempurnaan Allah.",
            kemenag: "Tidak ada satu pun yang setara dengan-Nya."
          }
        }
      ]
    }
  ]
};

// State
let currentSurah = 1;
let currentView = 'mushaf';
let currentTafsir = 'azhar';

// DOM Elements
const surahSelect = document.getElementById('surahSelect');
const mushafContent = document.getElementById('mushafContent');
const terjemahContent = document.getElementById('terjemahContent');
const tafsirContent = document.getElementById('tafsirContent');
const mushafSurahName = document.getElementById('mushafSurahName');
const mushafInfo = document.getElementById('mushafInfo');
const terjemahInfo = document.getElementById('terjemahInfo');

// Initialize
function init() {
  populateSurahSelect();
  renderCurrentSurah();
  setupEventListeners();
}

function populateSurahSelect() {
  quranData.surahs.forEach(surah => {
    const option = document.createElement('option');
    option.value = surah.number;
    option.textContent = `${surah.number}. ${surah.name} (${surah.nameArabic})`;
    surahSelect.appendChild(option);
  });
  surahSelect.value = currentSurah;
}

function getCurrentSurah() {
  return quranData.surahs.find(s => s.number === currentSurah);
}

function renderCurrentSurah() {
  const surah = getCurrentSurah();
  if (!surah) return;

  // Update headers
  mushafSurahName.textContent = `${surah.name} (${surah.nameArabic})`;
  mushafInfo.textContent = `Surah ${surah.number} • ${surah.ayahCount} Ayat • ${surah.type}`;
  terjemahInfo.textContent = `Surah ${surah.name}`;

  // Render Mushaf
  mushafContent.innerHTML = surah.ayahs.map(ayah => `
    <div class="ayat" data-ayah="${ayah.number}">
      <span class="ayat-number">${ayah.number}</span>
      ${ayah.arabic}
    </div>
  `).join('');

  // Render Translation
  terjemahContent.innerHTML = surah.ayahs.map(ayah => `
    <div class="terjemah-ayat">
      <strong>Ayat ${ayah.number}</strong><br>
      ${ayah.translation}
    </div>
  `).join('');

  // Render Tafsir
  renderTafsir();
}

function renderTafsir() {
  const surah = getCurrentSurah();
  if (!surah) return;

  tafsirContent.innerHTML = surah.ayahs.map(ayah => `
    <div class="tafsir-ayat">
      <strong>Ayat ${ayah.number}</strong><br>
      ${ayah.tafsir[currentTafsir] || 'Tafsir belum tersedia untuk ayat ini.'}
    </div>
  `).join('');
}

function setupEventListeners() {
  // Surah selector
  surahSelect.addEventListener('change', (e) => {
    currentSurah = parseInt(e.target.value);
    renderCurrentSurah();
  });

  // View buttons
  document.getElementById('btnMushaf').addEventListener('click', () => switchView('mushaf'));
  document.getElementById('btnTerjemah').addEventListener('click', () => switchView('terjemah'));
  document.getElementById('btnTafsir').addEventListener('click', () => switchView('tafsir'));

  // Tafsir filters
  document.querySelectorAll('.tafsir-filter').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.tafsir-filter').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentTafsir = e.target.dataset.tafsir;
      renderTafsir();
    });
  });

  // Search
  document.getElementById('searchBtn').addEventListener('click', performSearch);
  document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
  });
}

function switchView(view) {
  currentView = view;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.view-buttons button').forEach(b => b.classList.remove('active'));

  document.getElementById(`${view}View`).classList.add('active');
  document.getElementById(`btn${view.charAt(0).toUpperCase() + view.slice(1)}`).classList.add('active');
}

function performSearch() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!query) return;

  // Simple search by number or name
  let found = null;
  if (query.includes(':')) {
    const [surahNum] = query.split(':');
    found = quranData.surahs.find(s => s.number === parseInt(surahNum));
  } else {
    found = quranData.surahs.find(s => 
      s.name.toLowerCase().includes(query) || 
      s.number.toString() === query
    );
  }

  if (found) {
    currentSurah = found.number;
    surahSelect.value = currentSurah;
    renderCurrentSurah();
    switchView('mushaf');
    alert(`Ditemukan: Surah ${found.name}`);
  } else {
    alert('Surah tidak ditemukan. Coba "Al-Fatihah" atau "1" atau "112".');
  }
}

// Start
document.addEventListener('DOMContentLoaded', init);
