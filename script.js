const state = {
  surahs: [],
  currentSurah: 1,
  currentView: "mushaf",
  currentTafsir: "azhar",
  focusedAyah: null
};

const tafsirSources = {
  azhar: {
    title: "Tafsir Al-Azhar",
    authorLabel: "KARYA BUYA HAMKA",
    author: "Haji Abdul Malik Karim Amrullah (Hamka)",
    description: "Tafsir Al-Azhar merupakan karya penafsiran Buya Hamka. Pada tahap ini, panel disiapkan sebagai tempat membaca penafsiran per surah dan per ayat setelah teks sumber, jilid, serta halaman diverifikasi.",
    url: "https://archive.org/details/tafsir-al-azhar-10"
  },
  misbah: {
    title: "Tafsir Al-Mishbah",
    authorLabel: "KARYA M. QURAISH SHIHAB",
    author: "M. Quraish Shihab",
    description: "Tafsir Al-Mishbah: Pesan, Kesan, dan Keserasian Al-Qur'an merupakan karya M. Quraish Shihab. Panel ini akan memuat materi penafsiran setelah sumber dan rujukan halaman diperiksa.",
    url: "https://archive.org/details/tafsir-al-mishbah-prof-dr.-m.-quraish-shihab-"
  },
  kemenag: {
    title: "Tafsir Kementerian Agama RI",
    authorLabel: "KEMENTERIAN AGAMA REPUBLIK INDONESIA",
    author: "Kementerian Agama Republik Indonesia",
    description: "Tafsir Al-Qur'an yang diterbitkan Kementerian Agama Republik Indonesia. Materi per ayat akan ditambahkan dengan mencantumkan edisi, jilid, dan halaman rujukan yang digunakan.",
    url: "https://archive.org/details/kemenag-al-quran-dan-tafsirnya"
  }
};

const $ = (selector) => document.querySelector(selector);
const surahSelect = $("#surahSelect");
const appStatus = $("#appStatus");

function setStatus(message, isError = false) {
  appStatus.textContent = message;
  appStatus.classList.toggle("error", isError);
}

function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function getCurrentSurah() {
  return state.surahs.find((surah) => surah.number === state.currentSurah);
}

function populateSurahSelect() {
  surahSelect.replaceChildren();
  state.surahs.forEach((surah) => {
    const option = document.createElement("option");
    option.value = String(surah.number);
    option.textContent = `${String(surah.number).padStart(3, "0")} · ${surah.name} (${surah.nameArabic}) · ${surah.ayahCount} ayat`;
    surahSelect.append(option);
  });
  surahSelect.value = String(state.currentSurah);
  surahSelect.disabled = false;
  $("#prevSurah").disabled = false;
  $("#nextSurah").disabled = false;
}

function makeVerseTopline(ayah) {
  const top = document.createElement("div");
  top.className = "verse-topline";

  const number = document.createElement("span");
  number.className = "verse-number";
  number.textContent = ayah.number;

  const location = document.createElement("span");
  location.className = "verse-location";
  const parts = [];
  if (ayah.juz) parts.push(`Juz ${ayah.juz}`);
  if (ayah.page) parts.push(`Halaman ${ayah.page}`);
  location.textContent = parts.join(" · ");

  top.append(number, location);
  return top;
}

function renderMushaf(surah) {
  const container = $("#mushafContent");
  const fragment = document.createDocumentFragment();

  surah.ayahs.forEach((ayah) => {
    const card = document.createElement("article");
    card.className = "verse-card";
    card.id = `ayat-${ayah.number}`;
    card.append(makeVerseTopline(ayah));

    const arabic = document.createElement("p");
    arabic.className = "verse-arabic";
    arabic.lang = "ar";
    arabic.dir = "rtl";
    arabic.textContent = ayah.arabic;

    const latin = document.createElement("p");
    latin.className = "verse-latin";
    latin.textContent = ayah.latin;

    card.append(arabic, latin);
    fragment.append(card);
  });

  container.replaceChildren(fragment);
}

function renderTranslation(surah) {
  const container = $("#terjemahContent");
  const fragment = document.createDocumentFragment();

  surah.ayahs.forEach((ayah) => {
    const card = document.createElement("article");
    card.className = "translation-card";
    card.id = `terjemah-ayat-${ayah.number}`;

    const top = makeVerseTopline(ayah);
    const text = document.createElement("p");
    text.textContent = ayah.translation || "Terjemahan belum tersedia.";

    card.append(top, text);

    if (ayah.footnotes) {
      const note = document.createElement("div");
      note.className = "translation-footnote";
      note.textContent = `Catatan: ${ayah.footnotes}`;
      card.append(note);
    }

    fragment.append(card);
  });

  container.replaceChildren(fragment);
}

function renderTafsir(surah) {
  const source = tafsirSources[state.currentTafsir];
  $("#tafsirSourceTitle").textContent = source.title;
  $("#tafsirAuthorLabel").textContent = source.authorLabel;
  $("#tafsirAuthor").textContent = source.author;
  $("#tafsirDescription").textContent = source.description;
  $("#tafsirSourceLink").href = source.url;
  $("#tafsirCurrentReference").textContent = state.focusedAyah
    ? `Rujukan yang dipilih: Surah ${surah.name}, ayat ${state.focusedAyah}. Materi tafsir ayat ini belum dimasukkan.`
    : `Surah yang sedang dipilih: ${surah.name}. Pilih nomor ayat melalui pencarian untuk menandai rujukan yang akan dilengkapi.`;

  document.querySelectorAll(".tafsir-tab").forEach((button) => {
    const active = button.dataset.tafsir === state.currentTafsir;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

function renderCurrentSurah() {
  const surah = getCurrentSurah();
  if (!surah) return;

  $("#mushafTitle").textContent = surah.name;
  $("#mushafMeta").textContent = `Surah ${surah.number} · ${surah.ayahCount} ayat`;
  $("#surahArabicName").textContent = surah.nameArabic;
  $("#terjemahMeta").textContent = `Surah ${surah.name} · ${surah.ayahCount} ayat`;
  $("#tafsirMeta").textContent = `Sumber penafsiran untuk Surah ${surah.name}`;
  surahSelect.value = String(surah.number);

  renderMushaf(surah);
  renderTranslation(surah);
  renderTafsir(surah);

  $("#statSurah").textContent = formatNumber(state.surahs.length);
  $("#statAyah").textContent = formatNumber(state.surahs.reduce((sum, item) => sum + item.ayahCount, 0));
  $("#prevSurah").disabled = state.currentSurah === 1;
  $("#nextSurah").disabled = state.currentSurah === state.surahs.length;
}

function switchView(view) {
  state.currentView = view;
  document.querySelectorAll(".view-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `${view}View`);
  });
  document.querySelectorAll(".view-tab").forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

function selectSurah(number, focusedAyah = null) {
  const surah = state.surahs.find((item) => item.number === number);
  if (!surah) return false;

  state.currentSurah = number;
  state.focusedAyah = focusedAyah && focusedAyah <= surah.ayahCount ? focusedAyah : null;
  renderCurrentSurah();
  return true;
}

function highlightAyah(number) {
  document.querySelectorAll(".verse-card, .translation-card").forEach((card) => card.classList.remove("highlight"));
  if (!number) return;

  const targetId = state.currentView === "terjemah" ? `terjemah-ayat-${number}` : `ayat-${number}`;
  const target = document.getElementById(targetId);
  if (target) {
    target.classList.add("highlight");
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function normalizeText(value) {
  return value.toLocaleLowerCase("id-ID").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "").trim();
}

function performSearch(event) {
  if (event) event.preventDefault();
  const query = $("#searchInput").value.trim();
  if (!query) {
    setStatus("Masukkan nama surah atau nomor ayat. Contoh: Al-Baqarah atau 2:255.");
    return;
  }

  const verseMatch = query.match(/^(\d{1,3})\s*[:.]\s*(\d{1,3})$/);
  if (verseMatch) {
    const surahNumber = Number(verseMatch[1]);
    const ayahNumber = Number(verseMatch[2]);
    const surah = state.surahs.find((item) => item.number === surahNumber);
    if (!surah || ayahNumber < 1 || ayahNumber > surah.ayahCount) {
      setStatus("Nomor surah atau ayat tidak ditemukan. Periksa kembali format, misalnya 2:255.", true);
      return;
    }
    selectSurah(surahNumber, ayahNumber);
    switchView("mushaf");
    setStatus(`Ditemukan: Surah ${surah.name}, ayat ${ayahNumber}.`);
    requestAnimationFrame(() => highlightAyah(ayahNumber));
    return;
  }

  const normalized = normalizeText(query);
  let match = state.surahs.find((item) => String(item.number) === normalized);
  if (!match) {
    match = state.surahs.find((item) => normalizeText(item.name).includes(normalized));
  }

  if (!match) {
    setStatus(`Surah "${query}" belum ditemukan. Coba nama lengkap atau nomor surah.`, true);
    return;
  }

  selectSurah(match.number);
  switchView("mushaf");
  setStatus(`Surah ${match.name} berhasil dibuka.`);
  window.scrollTo({ top: document.querySelector(".reader-toolbar").offsetTop - 12, behavior: "smooth" });
}

function setupEvents() {
  surahSelect.addEventListener("change", (event) => {
    selectSurah(Number(event.target.value));
    setStatus(`Surah ${getCurrentSurah().name} berhasil dibuka.`);
  });

  $("#searchForm").addEventListener("submit", performSearch);

  document.querySelectorAll(".view-tab").forEach((button) => {
    button.addEventListener("click", () => {
      switchView(button.dataset.view);
      highlightAyah(state.focusedAyah);
    });
  });

  document.querySelectorAll(".tafsir-tab").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentTafsir = button.dataset.tafsir;
      renderTafsir(getCurrentSurah());
    });
  });

  $("#prevSurah").addEventListener("click", () => {
    if (state.currentSurah > 1) {
      selectSurah(state.currentSurah - 1);
      setStatus(`Surah ${getCurrentSurah().name} berhasil dibuka.`);
    }
  });

  $("#nextSurah").addEventListener("click", () => {
    if (state.currentSurah < state.surahs.length) {
      selectSurah(state.currentSurah + 1);
      setStatus(`Surah ${getCurrentSurah().name} berhasil dibuka.`);
    }
  });
}

async function init() {
  try {
    const response = await fetch("./data/quran.json");
    if (!response.ok) throw new Error(`Gagal memuat data (${response.status}).`);
    const data = await response.json();

    state.surahs = data.surahs || [];
    if (state.surahs.length !== 114) throw new Error("Data surah tidak lengkap.");

    populateSurahSelect();
    setupEvents();
    selectSurah(1);
    setStatus(`Data berhasil dimuat: ${formatNumber(data.surahCount)} surah dan ${formatNumber(data.ayahCount)} ayat.`);
  } catch (error) {
    console.error(error);
    setStatus("Data Al-Qur'an gagal dimuat. Pastikan folder data/quran.json ikut diunggah ke GitHub bersama index.html, style.css, dan script.js.", true);
    surahSelect.innerHTML = '<option>Data belum tersedia</option>';
  }
}

document.addEventListener("DOMContentLoaded", init);
