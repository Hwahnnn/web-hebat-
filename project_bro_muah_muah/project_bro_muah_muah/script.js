// =========================================================================
// 1. DATA KARTU (Kategori: Tradisi Sosial, Makanan Kuliner, Seni,
//    Mitologi/Cerita Rakyat, Meme | Rarity: Biasa, Langka, Menarik, Legend)
// =========================================================================
const cardsData = [
  {
    id: 1,
    title: "SILA Ke-2",
    region: "Indonesia",
    category: "Nilai Pancasila",
    rarity: "Legend",
    image: "images/SILAKE2.jpeg",
    frame: "",
    emoji: "🌺",
    shortDesc: "-",
    philosophy: "Menampilkan simbol mata rantai emas yang saling berkaitan sebagai lambang hubungan antarmanusia yang setara, saling menopang, dan tidak terputus. Di bagian bawahnya ditegaskan bahwa setiap individu memiliki harkat, martabat, hak, serta kewajiban yang sama tanpa diskriminasi.",
    pancasila: "Sila Ke-2 Mengajak kita memperlakukan sesama secara adil, berempati, menjunjung hak asasi manusia, dan membela kebenaran serta keadilan baik di dunia nyata maupun dalam interaksi sosial sehari-hari.",
    antiHoax: "-",
    source: "Google",
  },
  {
    id: 2,
    title: "SILA Ke-1",
    region: "Indonesia",
    category: "Nilai Pancasila",
    rarity: "Legend",
    image: "images/SILAKE1.png",
    frame: "",
    emoji: "🔥",
    shortDesc: "-",
    philosophy:
      "Bintang emas melambangkan cahaya Tuhan yang menjadi penerang bagi kehidupan manusia. Bintang tersebut memiliki makna bahwa bangsa Indonesia percaya kepada Tuhan Yang Maha Esa dan menjadikan nilai-nilai ketuhanan sebagai pedoman dalam kehidupan.",
    pancasila: "Sila Pertama mengarahkan kita untuk beriman dan bertakwa sesuai keyakinan masing masing sekaligus menghormati kebebasan beribadah serta kerukunan antar umat beragama di tengah keberagaman indonesia.",
    antiHoax:
      "Nilai etika antihoaks dalam sila pertama Pancasila adalah selalu berkata jujur dan tidak menyebarkan berita bohong. Kita harus menggunakan informasi dengan bijak serta tidak membuat berita yang dapat merugikan atau menimbulkan perpecahan antarumat beragama.",
    source: "GOOGLE",
  },
  {
    id: 3,
    title: "Wayang Kulit",
    region: "Indonesia",
    category: "Tradisi",
    rarity: "Menarik",
    image: "images/Wayang.jpeg",
    frame: "",
    emoji: "-",
    shortDesc: "=",
    philosophy:
      "Wayang memiliki filosofi tentang kehidupan manusia yang menggambarkan perjuangan antara kebaikan dan kejahatan. Wayang mengajarkan bahwa setiap manusia harus memiliki sikap jujur, berani, bijaksana, bertanggung jawab, dan selalu membela kebenaran.",
    pancasila: "Sila ke-3 Wayang merupakan warisan budaya Indonesia yang harus dijaga bersama. Wayang juga mengajarkan pentingnya persatuan dan menghindari permusuhan.",
    source: "Google",
  },
  {
    id: 4,
    title: "Wiwok Detok",
    region: "Indonesia",
    category: "Meme",
    rarity: "Langka",
    image: "images/IMSORRY.jpeg",
    frame: "",
    emoji: "🍛",
    shortDesc: "Wiwok Detok",
    philosophy: "Wiwok Detok Not Onle Tok Detok",
    pancasila: "Sila ke-2 & ke-4 — Kesetaraan derajat manusia dan kebersamaan.",
    antiHoax: "Mengajarkan etika berdiskusi di media sosial: duduk setara, saling menghargai pendapat, dan tidak menyebar fitnah.",
    source: "Tradisi Kuliner Karangasem, Bali.",
  },
  {
    id: 5,
    title: "SILA Ke-3",
    region: "Indonesia",
    category: "Nilai Pancasila",
    rarity: "Legend",
    image: "images/SILAKE3.jpeg",
    frame: "",
    emoji: "🎨",
    shortDesc: "-",
    philosophy: "Pohon beringin yang kokoh dengan akar gantung melambangkan tempat berteduh pemersatu bangsa serta seruan menjaga persatuan dan keberagaman Indonesia.",
    pancasila: "Sila ke-3 mengajak kita mendahulukan kepentingan bersama serta saling merangkul di tengah perbedaan suku, agama, ras, dan budaya.",
    antiHoax: "Melatih etika pengelolaan informasi: mencantumkan kredit kreator/sumber asli saat mengunggah ulang foto atau karya digital orang lain.",
    source: "GOOGLE",
  },
  {
    id: 6,
    title: "SILA Ke-4",
    region: "Indonesia",
    category: "Nilai Pancasila",
    rarity: "Legend",
    image: "images/SILAKE4.jpeg",
    frame: "",
    emoji: "🎶",
    shortDesc: "-",
    philosophy: "Kepala banteng di atas latar merah melambangkan hewan sosial yang suka berkumpul, menegaskan pentingnya musyawarah untuk mufakat dalam mengambil keputusan bersama.",
    pancasila: "Sila ke-4 mengajak kita menghargai pendapat orang lain, mengutamakan kepentingan bersama, dan bersikap bijaksana serta demokratis dalam berdiskusi.",
    antiHoax: "Mendorong literasi media yang seimbang: memeriksa berbagai sudut pandang kredibel agar tidak terjebak ruang gema hoaks.",
    source: "GOOGLE",
  },
  {
    id: 7,
    title: "SILA Ke-5",
    region: "Indonesia",
    category: "Nilai Pancasila",
    rarity: "Legend",
    image: "images/SILAKE5.jpeg",
    frame: "",
    emoji: "🦚",
    shortDesc: "-",
    philosophy: "Ilustrasi padi dan kapas melambangkan kebutuhan pokok pangan dan sandang yang menjadi syarat kesejahteraan bersama serta hak atas keadilan tanpa diskriminasi.",
    pancasila: "Sila ke-5 mengajak kita menumbuhkan gotong royong, saling membantu, dan menghormati hak sesama agar keadilan sosial terwujud merata",
    antiHoax: "Mengingatkan pentingnya menyebarkan narasi yang membawa kedamaian, bukan kabar palsu yang merusak harmoni masyarakat.",
    source: "GOOGLE",
  },
  {
    id: 8,
    title: "Upacara Ngaben",
    region: "Bali",
    category: "Tradisi",
    rarity: "Menarik",
    image: "images/NGABEN.jpeg",
    frame: "",
    emoji: "📜",
    shortDesc: "Bali",
    philosophy: "Kartu ini menyoroti Upacara Ngaben sebagai ritual Pitra Yadnya umat Hindu di Bali prosesi kremasi atau penyucian jenazah yang diiringi bade dan warga sebagai simbol pengembalian unsur Panca Maha Bhuta ke alam semesta sekaligus ungkapan bakti, doa, dan penghormatan terakhir keluarga kepada leluhur.",
    pancasila: "Pelaksanaannya mencerminkan Sila Pertama lewat penghormatan terhadap keyakinan spiritual, Sila Kedua melalui empati kepada keluarga berduka, serta Sila Ketiga dan Kelima lewat semangat menyama braya dan gotong royong lintas banjar tanpa memandang status ekonomi.",
    antiHoax: "Cermin nyata bahaya hoaks dan rumor di media sosial yang memicu kepanikan sebelum fakta terverifikasi.",
    source: "GOOGLE",
  },
  // === KARTU KHUSUS KATEGORI MEME (PACK TERPISAH) ===
  {
    id: 9,
    title: "Lawar Plek",
    region: "Bali",
    category: "Kuliner",
    rarity: "Langka",
    image: "images/Lawar.jpeg",
    frame: "",
    emoji: "📱",
    shortDesc: "Bali",
    philosophy: "Kartu ini menampilkan Lawar Plek, kuliner tradisional Bali berbahan daging cincang, kelapa parut, bumbu base genep, dan campuran segar yang tidak melalui pemasakan api, sehingga merepresentasikan kekayaan cita rasa sekaligus tradisi pengolahan pangan lokal.",
    pancasila: "Tradisi membuat lawar di lingkungan masyarakat mencerminkan Sila Ketiga lewat semangat gotong royong dan persatuan warga, Sila Kedua melalui sikap saling menghormati perbedaan preferensi pangan, serta Sila Pertama dan Kelima dengan menjaga toleransi aturan kehalalan, kesehatan, dan keadilan konsumsi antarwarga.",
    antiHoax: "Ingat: pesan berantai tanpa tanggal, lokasi, dan rujukan media kredibel hampir pasti hoaks atau misinformasi.",
    source: "GOOGLE",
  },
  {
    id: 10,
    title: "GAMELAN'",
    region: "Indonesia",
    category: "Seni",
    rarity: "Langka",
    image: "images/GAMELAN.jpeg",
    frame: "",
    emoji: "🕰️",
    shortDesc: "Bali dan Jawa",
    philosophy: "Kartu ini menampilkan Gamelan sebagai ansambel musik tradisional Nusantara khususnya di Bali dan Jawa yang memadukan gong, kendang, gangsa/saron, dan instrumen perkusi lain untuk mengiringi tarian, pewayangan, serta upacara adat sebagai warisan budaya yang tetap hidup.",
    pancasila: "Ansambel ini mencerminkan Sila Ketiga melalui kekompakan dan keselarasan lintas pemain, Sila Kedua lewat saling menghargai peran tiap instrumen, serta Sila Pertama saat mengiringi ritual adat dan melestarikan seni bersama.",
    antiHoax: "Gunakan fitur pencarian gambar terbalik (Reverse Image Search) untuk mengecek kapan dan di mana video itu sebenarnya direkam.",
    source: "GOOGLE",
  },
  {
    id: 11,
    title: "Samsam Guling",
    region: "Bali",
    rarity: "Biasa",
    category: "Kuliner",
    image: "images/SAMSAM.jpeg",
    frame: "",
    emoji: "🤡",
    shortDesc: "Bali",
    philosophy: "Kartu ini menampilkan Samsam Guling, hidangan khas Bali berbahan perut babi (samcan) yang dibumbui base genep dan dipanggang sambil diputar hingga kulitnya renyah serta dagingnya empuk, sehingga merepresentasikan kekayaan kuliner sekaligus tradisi jamuan masyarakat Bali.",
    pancasila: "Hidangan ini berkaitan dengan Sila Ketiga lewat kebersamaan saat acara adat atau keluarga, Sila Kedua melalui sikap saling menghargai perbedaan preferensi makanan, serta Sila Pertama dan Kelima lewat toleransi aturan kehalalan, kesehatan, dan keadilan akses pangan di ruang publik.",
    antiHoax: "Baca isi berita sampai tuntas dan bandingkan minimal dua sumber resmi sebelum berkomentar atau membagikan.",
    source: "GOOGLE",
  },
  {
    id: 12,
    title: "Bakar Batu'",
    region: "Papua",
    rarity: "Menarik",
    category: "Tradisi",
    image: "images/BAKARBATU.jpeg",
    frame: "",
    emoji: "🤡",
    shortDesc: "Papua",
    philosophy: "Bakar Batu, tradisi kuliner dan ritual kebersamaan masyarakat Papua dengan memasak bahan pangan menggunakan batu yang dipanaskan untuk memperingati acara adat, pernikahan, syukuran, atau momen penting warga.",
    pancasila: "Tradisi ini berkaitan dengan Sila Ketiga lewat gotong royong dan persatuan komunitas dan Sila Pertama melalui ungkapan rasa syukur.",
    antiHoax: "Baca isi berita sampai tuntas dan bandingkan minimal dua sumber resmi sebelum berkomentar atau membagikan.",
    source: "GOOGLE",
  },
];

// =========================================================================
// 2. DATA PACK (Pack Budaya & Pack Meme Terpisah)
// =========================================================================
const packsData = [
  {
    id: "pack-nusantara",
    group: "budaya",
    name: "Pack Nusantara",
    subtitle: "Berisi kartu ",
    icon: "🌺",
    cost: 50,
    drawCount: 2,
    bgGradient: "linear-gradient(135deg, #8b3a2b, #4a1c14)",
    cardPoolIds: [8, 9, 3, 10, 11, 12],
  },
  {
    id: "pack-seni-mitologi",
    group: "budaya",
    name: "Pack Filosofis",
    subtitle: "Berisi kartu ",
    icon: "🎭",
    cost: 100,
    drawCount: 2,
    bgGradient: "linear-gradient(135deg, #2b5876, #1d3547)",
    cardPoolIds: [1, 2, 7, 6, 5],
  },
  {
    id: "pack-meme-khusus",
    group: "meme",
    name: "Pack Meme",
    subtitle: "Pack ",
    icon: "😂",
    cost: 500,
    drawCount: 2,
    bgGradient: "linear-gradient(135deg, #1f6f5b, #113d32)",
    cardPoolIds: [4],
  },
];

// =========================================================================
// 3. DATA SOAL MINI-GAME (Dengan Kategori Skenario)
// =========================================================================
const quizData = [
  {
    tag: "Verifikasi Video & Isu Papua",
    question: "1. Kamu melihat video keramaian di media sosial dengan narasi dramatis yang diklaim baru saja terjadi di Papua, tetapi tidak ada tanggal maupun sumber media jelas. Apa langkah paling beretika?",
    options: ["Langsung membagikan ke grup keluarga supaya semua waspada.", "Menahan diri untuk share, lalu memeriksa tanggal asli video dan berita dari media kredibel.", "Menulis komentar emosional menyalahkan kelompok tertentu."],
    answer: 1,
    explanation: "Sesuai etika pengelolaan informasi dan nilai Menyama Braya, verifikasi waktu, lokasi, dan sumber resmi wajib dilakukan karena video lama sering dipakai ulang dengan konteks keliru.",
  },
  {
    tag: "Empati & Tat Twam Asi",
    question: "2. Sebuah akun anonim menyebarkan narasi yang menggeneralisasi dan merendahkan warga dari suatu daerah akibat satu isu yang belum terkonfirmasi. Sikap yang selaras dengan Sila ke-2 & Tat Twam Asi adalah...",
    options: [
      "Tidak ikut menyebarkan generalisasi tersebut dan melaporkan konten ujaran kebencian.",
      "Ikut membagikan ulang sambil menulis 'tidak tahu benar atau salah, tapi ramai'.",
      "Mengubah judulnya agar lebih menarik perhatian pengikut.",
    ],
    answer: 0,
    explanation: "Tat Twam Asi dan Sila ke-2 mengajarkan empati dan penghormatan martabat manusia—menolak generalisasi yang memecah belah persatuan.",
  },
  {
    tag: "Musyawarah di Grup Chat",
    question: "3. Teman di grup chat mendesakmu segera menyebarkan tangkapan layar pesan berantai tentang isu keamanan di daerah tertentu tanpa tautan rujukan. Apa tindakan terbaik?",
    options: ["Meneruskan pesan tersebut karena dikirim oleh teman dekat.", "Mengajak anggota grup mengecek kebenarannya terlebih dahulu sebelum menyebarluaskan.", "Menyalin teksnya dan mengunggah ulang sebagai status pribadi."],
    answer: 1,
    explanation: "Seperti tradisi musyawarah (Sila ke-4), klarifikasi bersama mencegah rantai hoaks menyebar lebih luas.",
  },
  {
    tag: "Hak Cipta & Kredit Karya",
    question: "4. Saat membuat poster atau website edukasi budaya Nusantara, kamu mengambil foto tarian tradisional milik fotografer lokal di internet. Prinsip etika informasi yang benar adalah...",
    options: [
      "Mencantumkan nama pemilik karya/sumber secara jelas serta menjaga konteks asli foto.",
      "Menghapus tanda air (watermark) agar desain terlihat lebih bersih.",
      "Mengakuinya sebagai dokumentasi pribadi karena dipakai untuk tugas kuliah.",
    ],
    answer: 0,
    explanation: "Menghargai hak cipta dan mencantumkan sumber merupakan bagian penting dari etika pengelolaan informasi dan Sila ke-5.",
  },
  {
    tag: "Lawan Clickbait",
    question: "5. Kamu menemukan berita dengan judul sangat provokatif tentang konflik antar-warga, namun setelah dibaca isinya ternyata hanya kesalahpahaman kecil yang sudah selesai damai. Apa tindakanmu?",
    options: ["Membagikan judulnya saja agar menarik banyak komentar.", "Tidak menyebarkan judul provokatifnya dan meluruskan konteks sebenarnya jika ada yang membahas.", "Menambahkan opini pribadi yang makin memanaskan suasana."],
    answer: 1,
    explanation: "Membaca tuntas dan meluruskan konteks melindungi ruang digital dari kepanikan akibat judul clickbait.",
  },
  {
    tag: "Klarifikasi Hoaks",
    question: "6. Lembaga cek fakta resmi merilis klarifikasi bahwa kabar viral tentang situasi di Papua ternyata hoaks. Apa langkah konstruktif yang bisa dilakukan?",
    options: ["Membiarkannya saja karena hoaks sudah terlanjur ramai.", "Membagikan tautan klarifikasi resmi secara sopan kepada pihak yang terlanjur terpapar hoaks.", "Membuat judul tandingan yang sama-sama provokatif."],
    answer: 1,
    explanation: "Menyebarkan informasi terverifikasi secara santun membantu memulihkan ruang digital yang sehat dan menjaga persatuan Indonesia.",
  },
  { tag: "Sila Pertama & Toleransi",
    question: "7. Di media sosial muncul unggahan yang memotong ayat atau ajaran agama tertentu untuk memicu perdebatan antarumat beragama. sikap yang paling tepat adalah?",
    options : ["Ikut menyebarkan isu isu tersebut digrup keluarga.", "Menahan diri, memeriksa konteks utuh serta klarifikasi resmi, dan tidak ikut menyebarkan provokasi.", "Membalas postingan tersebut"],
    answer: 1,
    explanation: "Ketuhanan Yang Maha Esa menuntut kejujuran dan penghormatan antar umat beragama.",
  },
  { tag: "Cek Fakta",
    question: "8. Ada berita viral tanpa sumber yang jelas. Apa yang sebaiknya dilakukan?",
    options : ["Langsung disebar ke semua grup.", "Cek sumber resminya dulu.", "Balas dengan emosi."],
    answer: 1,
    explanation: "Selalu verifikasi sumber sebelum membagikan informasi.",
  },
  { tag: "Privasi digital",
    question: "9. Teman mengirim tangkapan layar chat pribadi yang sensitif digrup. Tindakan yang benar adalah...",
    options : ["Meneruskannya digrup lain.", "Menyimpannya untuk bahan sindiran.", "Tidak menyebarkannya dan menjaga privasi orang lain"],
    answer: 2,
    explanation: "Menjaga privasi dan etika komunikasi adalah bagian dari literasi digital.",
  },
  { tag: "Judul Sensasional",
    question: "10. Sebuah tautan memakai judul heboh, tapi isinya tidak nyambung. Sikap yang paling bijak adalah...",
    options : ["Menahan diri dan tidak menyebarkan clickbait.", "Membagikannya karena lucu.", "Mengubah judulnya agar makin provokatif."],
    answer: 0,
    explanation: "Judul sensasional sering dipakai untuk menggiring opini tanpa fakta.",
  },
];

// Penyimpanan Kustomisasi Gambar & Bingkai Kartu
const STORAGE_KEY = "nusantara_custom_cards_v2";
let customCardAssets = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

function getCardImage(card) {
  return customCardAssets[card.id]?.image || card.image;
}

function getCardFrame(card) {
  return customCardAssets[card.id]?.frame || card.frame;
}

function getCardSource(card) {
  return customCardAssets[card.id]?.source || card.source;
}

// Render Artwork + Bingkai Kartu (PNG kustom atau bingkai bawaan per Rarity)
function renderArtworkHTML(card, isLocked = false) {
  if (isLocked) {
    return `
          <div class="tcg-artwork">
            <div class="tcg-placeholder">
              <div style="font-size:2.3rem; margin-bottom:0.2rem;">🔒</div>
              <small style="font-weight:700;">Belum Terbuka</small>
            </div>
          </div>
        `;
  }
  const imgSrc = getCardImage(card);
  const frameSrc = getCardFrame(card);
  const frameHTML = frameSrc ? `<img class="art-frame" src="${frameSrc}" alt="Bingkai ${card.title}" />` : `<div class="builtin-frame frame-${card.rarity}"></div>`;

  return `
        <div class="tcg-artwork">
          <img class="art-main" src="${imgSrc}" alt="${card.title}"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
          <div class="tcg-placeholder" style="display:none;">
            <div style="font-size:2.8rem;">${card.emoji}</div>
            <small>${card.category}</small>
          </div>
          ${frameHTML}
        </div>
      `;
}

// =========================================================================
// STATE APLIKASI & SEQUENTIAL PACK REVEAL (1 PER 1)
// =========================================================================
let userPoints = 60;
let unlockedIds = new Set();
let currentFilter = "all";
let lastDrawnCards = [];

// State Buka Pack 1 per 1
let stageQueue = [];
let stageIndex = 0;
let stageCardFlipped = false;
let currentPackName = "";

// State Mini-Game
let currentQuestion = 0;
let lives = 3;
let streak = 0;
let sessionEarnedPoints = 0;
let answeredCurrent = false;
let hintUsedThisQuestion = false;

function updatePointsUI() {
  document.getElementById("nav-points").textContent = userPoints;
  document.getElementById("pack-points").textContent = userPoints;
  const gamePtsEl = document.getElementById("game-points-display");
  if (gamePtsEl) gamePtsEl.textContent = `${userPoints} Poin`;
  document.getElementById("collected-count").textContent = unlockedIds.size;
  document.getElementById("total-cards-count").textContent = cardsData.length;
  renderPacksStore();
}

function renderPacksStore() {
  const budayaGrid = document.getElementById("packs-budaya-grid");
  const memeGrid = document.getElementById("packs-meme-grid");

  const renderPackCard = (pack) => {
    const canAfford = userPoints >= pack.cost;
    const extraClass = pack.group === "meme" ? "meme-pack" : "";
    return `
          <div class="pack-item-card ${extraClass}">
            <div class="pack-visual" style="background:${pack.bgGradient};"
                 onclick="startSequentialPack('${pack.id}')">
              <div style="font-size:2.3rem; margin-bottom:0.35rem;">${pack.icon}</div>
              <strong style="font-size:0.84rem; line-height:1.25;">${pack.name}</strong>
              <small style="opacity:0.85; margin-top:4px;">Isi ${pack.drawCount} Kartu</small>
            </div>
            <h3 style="font-size:1.03rem; margin-bottom:0.25rem;">${pack.name}</h3>
            <p style="font-size:0.85rem; color:var(--muted);">${pack.subtitle}</p>
            <div class="pack-cost-tag">🪙 Biaya: ${pack.cost} Poin</div>
            <button class="btn btn-primary" style="width:100%;"
                    ${canAfford ? "" : "disabled"}
                    onclick="startSequentialPack('${pack.id}')">
              ${canAfford ? `Buka Pack (${pack.cost} Poin)` : `Poin Kurang (${pack.cost})`}
            </button>
          </div>
        `;
  };

  budayaGrid.innerHTML = packsData
    .filter((p) => p.group === "budaya")
    .map(renderPackCard)
    .join("");
  memeGrid.innerHTML = packsData
    .filter((p) => p.group === "meme")
    .map(renderPackCard)
    .join("");
}

// Mulai Membuka Pack (Kartu Dibuka 1 per 1 dengan Animasi Sesuai Rarity)
function startSequentialPack(packId) {
  const pack = packsData.find((p) => p.id === packId);
  const msgEl = document.getElementById("pack-message");
  if (!pack) return;

  if (userPoints < pack.cost) {
    msgEl.style.color = "var(--warning)";
    msgEl.textContent = `Poinmu (${userPoints} Poin) belum cukup. Mainkan Mini-Game di atas untuk menambah poin!`;
    return;
  }

  userPoints -= pack.cost;
  currentPackName = pack.name;

  const poolCards = cardsData.filter((c) => pack.cardPoolIds.includes(c.id));
  const shuffled = [...poolCards].sort(() => Math.random() - 0.5);
  stageQueue = shuffled.slice(0, Math.min(pack.drawCount, shuffled.length));
  lastDrawnCards = [...stageQueue];
  stageIndex = 0;

  let newCount = 0;
  stageQueue.forEach((card) => {
    if (!unlockedIds.has(card.id)) {
      unlockedIds.add(card.id);
      newCount++;
    }
  });

  msgEl.style.color = "var(--primary)";
  msgEl.textContent = newCount > 0 ? `Membuka ${pack.name}! Kamu mendapat ${newCount} kartu baru.` : `Membuka ${pack.name}! Klik kartu hasil tarikan di bawah untuk Inspect.`;

  updatePointsUI();
  renderPackResults();
  renderGallery();

  document.getElementById("pack-stage").classList.add("open");
  renderSingleStageCard();
}

// Render 1 Kartu Aktif di Panggung Buka Pack (Animasi Berbeda Tiap Rarity)
function renderSingleStageCard() {
  const card = stageQueue[stageIndex];
  const stageBox = document.getElementById("pack-stage-box");
  const content = document.getElementById("pack-stage-content");
  stageCardFlipped = false;

  // Ubah aura panggung sesuai rarity kartu yang sedang dibuka!
  stageBox.className = `pack-stage-box aura-${card.rarity}`;

  const rarityVibeText = {
    Biasa: "Aura Tenang • Kartu Biasa",
    Langka: "Kilau Biru Safir • Kartu Langka!",
    Menarik: "Pusaran Ungu • Kartu Menarik!",
    Legend: "CAHAYA EMAS • KARTU HEBAT!",
  }[card.rarity];

  const imgSrc = getCardImage(card);
  const frameSrc = getCardFrame(card);
  const frameHTML = frameSrc ? `<img class="art-frame" src="${frameSrc}" alt="Bingkai" />` : `<div class="builtin-frame frame-${card.rarity}"></div>`;

  const isLast = stageIndex === stageQueue.length - 1;

  content.innerHTML = `
        <span class="badge-top" style="background:#332720; color:#ffd479; border-color:#c88a2b;">
          ${currentPackName} • Kartu ${stageIndex + 1} dari ${stageQueue.length}
        </span>
        <h3 style="color:#ffd479; margin-top:0.25rem; font-size:1.1rem;">${rarityVibeText}</h3>
        <p style="color:#d6c7b8; font-size:0.88rem;">Klik kartu di bawah untuk membuka isinya!</p>

        <div class="single-card-stage pre-${card.rarity}" id="single-stage-card" onclick="flipCurrentStageCard()">
          <div class="single-flip-inner">
            <div class="flip-face flip-back">
              <div style="font-size:2.6rem; margin-bottom:0.4rem;">✦</div>
              <strong style="font-size:0.95rem; letter-spacing:0.5px;">KARTU #${stageIndex + 1}</strong>
              <small style="opacity:0.85; margin-top:6px;">Klik untuk Membuka</small>
            </div>
            <div class="flip-face flip-front">
              <div class="flip-front-art">
                <img class="art-main" src="${imgSrc}" alt="${card.title}"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
                <span style="display:none; font-size:3.5rem;">${card.emoji}</span>
                ${frameHTML}
              </div>
              <div class="flip-front-caption">
                <span>${card.title}</span>
                <small style="color:var(--primary); font-size:0.74rem;">${card.rarity} • ${card.category}</small>
              </div>
            </div>
          </div>
        </div>

        <div id="stage-action-area" style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
          <button class="btn btn-gold" onclick="flipCurrentStageCard()">Buka Kartu Ini</button>
        </div>
      `;
}

function flipCurrentStageCard() {
  if (stageCardFlipped) return;
  stageCardFlipped = true;

  const card = stageQueue[stageIndex];
  const cardEl = document.getElementById("single-stage-card");
  const actionArea = document.getElementById("stage-action-area");

  cardEl.classList.remove(`pre-${card.rarity}`);
  cardEl.classList.add("flipped", `reveal-${card.rarity}`);

  const isLast = stageIndex === stageQueue.length - 1;
  actionArea.innerHTML = `
        <button class="btn btn-secondary" onclick="inspectFromStage(${card.id})">🔍 Inspect Kartu Ini</button>
        ${
          isLast
            ? `<button class="btn btn-primary" onclick="closePackStage()">Selesai & Lihat Semua</button>`
            : `<button class="btn btn-primary" onclick="nextStageCard()">Lanjut Kartu Berikutnya (${stageIndex + 2}/${stageQueue.length}) →</button>`
        }
      `;
}

function nextStageCard() {
  stageIndex++;
  renderSingleStageCard();
}

function inspectFromStage(cardId) {
  openInspectModal(cardId);
}

function closePackStage() {
  document.getElementById("pack-stage").classList.remove("open");
}

function renderPackResults() {
  const resultsEl = document.getElementById("pack-results");
  if (lastDrawnCards.length === 0) {
    resultsEl.innerHTML = "";
    return;
  }
  resultsEl.innerHTML = lastDrawnCards
    .map(
      (card) => `
        <div class="tcg-card rarity-${card.rarity}" onclick="openInspectModal(${card.id})">
          ${renderArtworkHTML(card, false)}
          <div>
            <div class="tcg-meta-row">
              <span class="rarity-tag rarity-${card.rarity}">${card.rarity}</span>
              <span class="region-tag">${card.region}</span>
            </div>
            <div class="tcg-title">${card.title}</div>
            <div class="tcg-cat-label">${card.category}</div>
            <div class="tcg-inspect-hint">🔍 Klik untuk Inspect Kartu</div>
          </div>
        </div>
      `,
    )
    .join("");
}

function resetDemo() {
  userPoints = 60;
  unlockedIds.clear();
  lastDrawnCards = [];
  document.getElementById("pack-message").textContent = "Demo berhasil di-reset ke 60 Poin awal!";
  updatePointsUI();
  renderPackResults();
  renderGallery();
}

// Galeri & Filter
function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderGallery();
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  const filtered = cardsData.filter((card) => {
    if (currentFilter === "all") return true;
    if (currentFilter === "unlocked") return unlockedIds.has(card.id);
    return card.category === currentFilter;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--muted);">Belum ada kartu pada filter ini. Kumpulkan poin dari kuis dan buka pack!</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((card) => {
      const isUnlocked = unlockedIds.has(card.id);
      if (!isUnlocked) {
        return `
            <div class="tcg-card locked">
              ${renderArtworkHTML(card, true)}
              <div>
                <div class="tcg-meta-row">
                  <span class="rarity-tag">Terkunci</span>
                  <span class="region-tag">${card.category}</span>
                </div>
                <div class="tcg-title">Kartu #${card.id}</div>
                <div class="tcg-inspect-hint" style="color:var(--muted);">Buka pack untuk membuka</div>
              </div>
            </div>
          `;
      }

      return `
          <div class="tcg-card rarity-${card.rarity}" onclick="openInspectModal(${card.id})">
            ${renderArtworkHTML(card, false)}
            <div>
              <div class="tcg-meta-row">
                <span class="rarity-tag rarity-${card.rarity}">${card.rarity}</span>
                <span class="region-tag">${card.region}</span>
              </div>
              <div class="tcg-title">${card.title}</div>
              <div class="tcg-cat-label">${card.category}</div>
              <div class="tcg-inspect-hint">🔍 Inspect Kartu & Penjelasan</div>
            </div>
          </div>
        `;
    })
    .join("");
}

// Modal Inspect Kartu
function openInspectModal(id) {
  const card = cardsData.find((c) => c.id === id);
  if (!card) return;
  const imgSrc = getCardImage(card);
  const frameSrc = getCardFrame(card);
  const srcText = getCardSource(card);

  const frameHTML = frameSrc ? `<img class="art-frame" src="${frameSrc}" alt="Bingkai" />` : `<div class="builtin-frame frame-${card.rarity}"></div>`;

  document.getElementById("inspect-body").innerHTML = `
        <div class="inspect-layout">
          <div>
            <div class="inspect-card-frame">
              <div class="inspect-img-box" id="inspect-zoom-box" onclick="toggleInspectZoom()">
                <img class="art-main" src="${imgSrc}" alt="${card.title}"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
                <span style="display:none; font-size:4rem;">${card.emoji}</span>
                ${frameHTML}
              </div>
            </div>
            <div class="inspect-toolbar">
              <button class="btn btn-secondary" style="padding:0.45rem 0.8rem; font-size:0.82rem;" onclick="toggleInspectZoom()">
                🔍 Perbesar / Normal
              </button>
              <small style="color:var(--muted); font-size:0.78rem;">Klik kartu untuk zoom</small>
            </div>
          </div>

          <div>
            <div class="tcg-meta-row" style="padding-right:2rem;">
              <span class="rarity-tag rarity-${card.rarity}">${card.rarity}</span>
              <span class="region-tag">${card.region} • ${card.category}</span>
            </div>
            <h2 style="margin-bottom:0.25rem;">${card.title}</h2>
            <p style="color:var(--muted); font-size:0.95rem;">${card.shortDesc}</p>

            <div class="detail-block">
              <h4>Penjelasan Isi & Makna</h4>
              <p>${card.philosophy}</p>
            </div>
            <div class="detail-block">
              <h4>Kaitan Nilai Pancasila</h4>
              <p>${card.pancasila}</p>
            </div>
            <div class="detail-block">
              <h4>Sumber Rujukan & Kredit Gambar</h4>
              <p style="font-size:0.85rem; color:var(--muted);">${srcText}</p>
            </div>
          </div>
        </div>
      `;
  document.getElementById("inspect-modal").classList.add("open");
}

function toggleInspectZoom() {
  const box = document.getElementById("inspect-zoom-box");
  if (box) box.classList.toggle("zoomed");
}

function closeInspectModal() {
  document.getElementById("inspect-modal").classList.remove("open");
}

function closeInspectOnBg(e) {
  if (e.target.id === "inspect-modal") closeInspectModal();
}

// Panel Kelola Gambar & Bingkai Kartu
function toggleImageManager() {
  const panel = document.getElementById("image-manager");
  panel.style.display = panel.style.display === "none" ? "block" : "none";
}

function initImageManager() {
  const select = document.getElementById("select-card-img");
  select.innerHTML = cardsData.map((c) => `<option value="${c.id}">#${c.id} — ${c.title} [${c.rarity} • ${c.category}]</option>`).join("");
}

function readFileAsDataURL(file) {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.readAsDataURL(file);
  });
}

async function saveCustomCardAssets() {
  const cardId = Number(document.getElementById("select-card-img").value);
  const imgFile = document.getElementById("input-card-file").files[0];
  const frameFile = document.getElementById("input-card-frame").files[0];
  const creditInput = document.getElementById("input-card-credit").value.trim();
  const statusEl = document.getElementById("img-save-status");

  if (!imgFile && !frameFile && !creditInput) {
    statusEl.style.color = "var(--warning)";
    statusEl.textContent = "Pilih minimal gambar kartu, bingkai PNG, atau kredit sumber terlebih dahulu.";
    return;
  }

  const [imgData, frameData] = await Promise.all([readFileAsDataURL(imgFile), readFileAsDataURL(frameFile)]);

  const existing = customCardAssets[cardId] || {};
  customCardAssets[cardId] = {
    image: imgData || existing.image || "",
    frame: frameData || existing.frame || "",
    source: creditInput || existing.source || cardsData.find((c) => c.id === cardId).source,
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customCardAssets));
    statusEl.style.color = "var(--success)";
    statusEl.textContent = "Gambar & bingkai kartu berhasil disimpan!";
  } catch (err) {
    statusEl.style.color = "var(--warning)";
    statusEl.textContent = "Diterapkan di sesi ini (ukuran file cukup besar untuk penyimpanan browser).";
  }

  unlockedIds.add(cardId);
  updatePointsUI();
  renderPackResults();
  renderGallery();
}

function clearCustomImages() {
  customCardAssets = {};
  localStorage.removeItem(STORAGE_KEY);
  document.getElementById("img-save-status").textContent = "Semua gambar & bingkai kustom telah di-reset.";
  renderPackResults();
  renderGallery();
}

// =========================================================================
// MINI-GAME INTERAKTIF (STREAK + NYAWA + 50:50)
// =========================================================================
function renderQuiz() {
  const content = document.getElementById("game-content");
  const totalQ = quizData.length;
  const pct = Math.min(100, Math.round((currentQuestion / totalQ) * 100));

  document.getElementById("q-progress").textContent = `Soal ${Math.min(currentQuestion + 1, totalQ)} / ${totalQ}`;
  document.getElementById("q-lives").textContent = lives > 0 ? "❤️".repeat(lives) : "💔 0";
  document.getElementById("q-streak").textContent = `🔥 Streak: ${streak}x`;
  document.getElementById("quiz-progress-bar").style.width = `${pct}%`;
  updatePointsUI();

  // Kondisi Selesai atau Kehabisan Nyawa
  if (currentQuestion >= totalQ || lives <= 0) {
    document.getElementById("quiz-progress-bar").style.width = "100%";
    const titleText = lives <= 0 ? "Kesempatan Habis!" : "Tantangan Literasi Selesai!";
    content.innerHTML = `
          <div style="text-align:center; padding:1rem 0;">
            <div style="font-size:2.8rem; margin-bottom:0.5rem;">${lives <= 0 ? "🛡️" : "🏆"}</div>
            <h3>${titleText}</h3>
            <p style="font-size:1.05rem; margin:0.5rem 0;">
              Total Poin Didapat di Sesi Ini: <strong>+${sessionEarnedPoints} Poin</strong>
            </p>
            <p style="color:var(--primary); font-weight:700; margin-bottom:1.25rem;">
              Saldo Poin Kamu Sekarang: 🪙 ${userPoints} Poin
            </p>
            <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
              <a href="#buka-pack" class="btn btn-primary">Tukar Poin ke Pack Kartu →</a>
              <button class="btn btn-secondary" onclick="restartQuiz()">Main Lagi (Kumpulkan Poin)</button>
            </div>
          </div>
        `;
    return;
  }

  const item = quizData[currentQuestion];
  answeredCurrent = false;
  hintUsedThisQuestion = false;

  content.innerHTML = `
        <span class="scenario-tag">Kasus: ${item.tag}</span>
        <div class="question-text">${item.question}</div>
        <div class="options-list">
          ${item.options
            .map(
              (opt, idx) => `
            <button class="option-btn" id="opt-${idx}" onclick="selectAnswer(${idx})">${opt}</button>
          `,
            )
            .join("")}
        </div>
        <div class="feedback-box" id="quiz-feedback"></div>
        <div class="game-controls">
          <button class="btn btn-secondary" id="hint-5050-btn" onclick="useFiftyFifty()">
            💡 Bantuan 50:50 (Hapus 1 Opsi Salah)
          </button>
          <button class="btn btn-primary" id="next-btn" style="display:none;" onclick="nextQuestion()">
            ${currentQuestion === totalQ - 1 ? "Lihat Hasil & Total Poin" : "Soal Berikutnya →"}
          </button>
        </div>
      `;
}

function useFiftyFifty() {
  if (answeredCurrent || hintUsedThisQuestion) return;
  hintUsedThisQuestion = true;
  const item = quizData[currentQuestion];
  const wrongIndices = item.options.map((_, idx) => idx).filter((idx) => idx !== item.answer);
  const toEliminate = wrongIndices[Math.floor(Math.random() * wrongIndices.length)];
  const btn = document.getElementById(`opt-${toEliminate}`);
  if (btn) btn.classList.add("eliminated");
  const hintBtn = document.getElementById("hint-5050-btn");
  if (hintBtn) hintBtn.disabled = true;
}

function selectAnswer(selectedIdx) {
  if (answeredCurrent) return;
  answeredCurrent = true;

  const item = quizData[currentQuestion];
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("next-btn");
  const hintBtn = document.getElementById("hint-5050-btn");
  if (hintBtn) hintBtn.disabled = true;

  item.options.forEach((_, idx) => {
    const btn = document.getElementById(`opt-${idx}`);
    btn.disabled = true;
    if (idx === item.answer) btn.classList.add("correct");
    else if (idx === selectedIdx) btn.classList.add("wrong");
  });

  if (selectedIdx === item.answer) {
    streak++;
    const bonus = streak >= 2 ? (streak - 1) * 5 : 0;
    const gained = 20 + bonus;
    userPoints += gained;
    sessionEarnedPoints += gained;
    document.getElementById("q-streak").textContent = `🔥 Streak: ${streak}x`;
    updatePointsUI();

    feedbackEl.innerHTML = `
          <strong>Pilihan Tepat (+${gained} Poin${bonus > 0 ? ` termasuk Bonus Streak +${bonus}` : ""})!</strong><br>
          ${item.explanation}
        `;
  } else {
    streak = 0;
    lives--;
    document.getElementById("q-streak").textContent = `🔥 Streak: 0x`;
    document.getElementById("q-lives").textContent = lives > 0 ? "❤️".repeat(lives) : "💔 0";

    feedbackEl.innerHTML = `
          <strong>Kurang Tepat (-1 ❤️ Nyawa).</strong><br>
          ${item.explanation}
        `;
  }

  feedbackEl.classList.add("show");
  nextBtn.style.display = "inline-flex";
}

function nextQuestion() {
  currentQuestion++;
  renderQuiz();
}

function restartQuiz() {
  currentQuestion = 0;
  lives = 3;
  streak = 0;
  sessionEarnedPoints = 0;
  renderQuiz();
}

// Inisialisasi
initImageManager();
updatePointsUI();
renderGallery();
renderQuiz();
