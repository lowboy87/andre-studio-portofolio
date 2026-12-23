export const ASSETS = {
  velixirOrion: '/assets/Poster/Velixir%20Orion%20Eau%20De%20Parfum.jpeg',
  kelaya: '/assets/Poster/Kelaya.jpeg',
  hyaluC: '/assets/Poster/Hyalu-C.jpeg',
  morris: '/assets/Poster/Gemini_Generated_Image_83e9e4e7a18e8e49.jpeg',
  garnier: '/assets/Poster/Garnier.png',
  monacoRoyale: '/assets/Poster/Monaco%20Royale.jpeg',
  img_5: '/assets/img_5.jpg',
  img_6: '/assets/img_6.png',
  img_7: '/assets/img_7.png',
  img_8: '/assets/img_8.jpg',
  img_9: '/assets/img_9.png',
  img_10: '/assets/img_10.png',
  img_11: '/assets/img_11.jpg',
  img_12: '/assets/img_12.png',
  img_13: '/assets/img_13.jpg',
  img_14: '/assets/img_14.jpg'
};

export const STORAGE_KEY_ITEMS = 'portfolio_glass_items_v4';
export const LEGACY_ITEMS_KEY = 'portfolio_glass_items_v3';
export const STORAGE_KEY_PROFILE = 'portfolio_glass_profile_v3';
export const STORAGE_KEY_THEME = 'portfolio_glass_theme_v1';

export const categories = {
  motion: 'Motion 3D',
  ads: 'Iklan Produk',
  poster: 'Poster'
};

export function categoryOf(item) {
  if (item.type === 'poster') return 'poster';
  return item.videoKind === categories.motion ? 'motion' : 'ads';
}

export function groupGallery(items, filter, search) {
  const normalize = (text) => text.toLowerCase().replace(/[-\s]+/g, ' ').trim();
  const terms = normalize(search).split(' ');
  return Object.entries(categories).map(([key, label]) => {
    const works = items.filter((item) => categoryOf(item) === key);
    const entries = filter !== 'all' && filter !== key ? [] : works.filter((item) => {
      const text = normalize([item.brand, item.title, label, item.type, item.tools, item.platform, item.status].join(' '));
      return terms.every((term) => text.includes(term));
    });
    return { key, label, total: works.length, entries };
  });
}

export const defaultProfile = {
  primary: 'andre',
  suffix: '.studio',
  bio: 'Video editor & desainer poster yang meracik cut iklan ritmis 15–30 detik serta key visual editorial untuk membantu brand tampil menonjol.',
  location: 'Pekanbaru, Indonesia',
  email: 'andreesarlindo877@gmail.com',
  socialHandle: 'Portofolio Web Developer',
  socialUrl: 'https://andresrlndo-portfolio.vercel.app/'
};

const posterDefaults = {
  type: 'poster',
  status: 'Proyek Personal',
  ratio: '3:4',
  duration: '864 × 1152 px',
  platform: 'Poster digital'
};

export const velixirOrion = {
  ...posterDefaults,
  id: 'pos-velixir-orion',
  brand: 'Velixir',
  title: 'Orion Eau de Parfum',
  ratio: '2:3',
  duration: '832 × 1248 px',
  image: ASSETS.velixirOrion,
  objective: 'Menonjolkan bentuk botol dan detail emas pada kemasan Velixir Orion Eau de Parfum 35 ml.',
  concept: 'Dua helai daun kering membingkai botol berwarna amber. Asap tipis naik di belakang tutup emas, sementara titik-titik air menangkap cahaya di permukaan kaca.',
  reflection: 'Nama Orion tampak jelas di ruang gelap sebelah kiri. Arah daun membentuk garis diagonal yang membawa mata dari sudut bawah ke tutup botol.'
};

const videoDefaults = {
  type: 'video',
  status: 'Proyek Personal',
  ratio: '9:16',
  platform: 'Video vertikal',
  hasCustomThumb: true,
};

export const sungaiCokelat = {
  ...videoDefaults,
  id: 'vid-sungai-cokelat-riau',
  videoKind: categories.motion,
  brand: 'andre.studio',
  title: 'Sungai Cokelat Riau',
  duration: '1:04',
  image: '/assets/Video/sungai-cokelat-riau.jpg',
  videoSrc: '/assets/Video/sungai-cokelat-riau.mp4',
  objective: 'Mengajak penonton mencari tahu mengapa air sungai di Riau berwarna cokelat melalui animasi edukasi singkat.',
  concept: 'Cangkir raksasa menuangkan cairan cokelat ke sungai. Dari adegan jenaka itu, animasi mengajak penonton menelusuri lapisan tanah gambut untuk mencari asal warna airnya.',
  reflection: 'Penampang tanah memperlihatkan tumpukan daun dan ranting di bawah permukaan. Partikel bergerak mengikuti aliran air, sementara takarir berwarna kuning menyoroti istilah penting.'
};

export const defaultItems = [
  {
    ...videoDefaults,
    id: 'vid-belum-ada-panggilan-kerjaan',
    videoKind: categories.motion,
    title: 'Belum Ada Panggilan Kerjaan',
    brand: 'andre.studio',
    duration: '0:56',
    image: '/assets/Video/motion-1ei_DL4Zw.jpg',
    videoSrc: '/assets/Video/motion-1ei_DL4Zw-web.mp4',
  },
  {
    ...videoDefaults,
    id: 'vid-octarine-elixir-one',
    videoKind: categories.ads,
    title: 'Octarine Elixir One',
    brand: 'Octarine',
    duration: '0:10',
    image: '/assets/Video/octarine-elixir-one.jpg',
    videoSrc: '/assets/Video/octarine-elixir-one-web.mp4',
    videoUrl: 'https://drive.google.com/file/d/1t9gMM8gVCq1etw5nphgJtXgW3tkgoPZF/view',
  },
  {
    ...videoDefaults,
    id: 'vid-royal-blend',
    videoKind: categories.ads,
    title: 'Royal Blend',
    brand: 'andre.studio',
    image: '/assets/Video/royal-blend.jpg',
    videoSrc: '/assets/Video/royal-blend-web.mp4',
    videoUrl: 'https://drive.google.com/file/d/1YRqB1-3e7HZRcP8ej2kUf1UaTuSzUZOi/view',
  },
  {
    ...videoDefaults,
    id: 'vid-tom-ford-lost-cherry',
    videoKind: categories.ads,
    title: 'Tom Ford Lost Cherry',
    brand: 'Tom Ford',
    duration: '0:13',
    image: '/assets/Video/tom-ford-lost-cherry.jpg',
    videoSrc: '/assets/Video/tom-ford-lost-cherry-web.mp4',
    videoUrl: 'https://drive.google.com/file/d/1Td2t6GnUHTzXqgWUFVj96AUJwryBeX_0/view',
  },
  {
    ...videoDefaults,
    id: 'vid-terbentuknya-minyak-bumi',
    videoKind: categories.motion,
    title: 'Terbentuknya Minyak Bumi',
    brand: 'andre.studio',
    duration: '0:30',
    image: '/assets/Video/terbentuknya-minyak-bumi.jpg',
    videoSrc: '/assets/Video/terbentuknya-minyak-bumi.mp4',
    objective: 'Menjelaskan bagaimana sisa plankton dan alga di laut purba bisa menjadi minyak bumi setelah jutaan tahun.',
    concept: 'Penampang 3D memperlihatkan dasar laut yang perlahan tertutup endapan. Kamera mengikuti perjalanan minyak dari batuan induk hingga ke sumur bor.',
    reflection: 'Angka suhu dan kedalaman berubah seiring bertambahnya lapisan batuan. Warna yang berbeda membantu penonton membedakan minyak, gas, dan air yang terperangkap di bawah permukaan.'
  },
  {
    ...videoDefaults,
    id: 'vid-peta-yang-hidup',
    videoKind: categories.motion,
    title: 'Peta yang Hidup',
    brand: 'andre.studio',
    duration: '0:12',
    image: '/assets/Video/peta-yang-hidup.jpg',
    videoSrc: '/assets/Video/peta-yang-hidup.mp4',
    objective: 'Memperlihatkan cara beberapa lapisan data lapangan membentuk satu peta digital.',
    concept: 'Sebuah kota mini terurai menjadi lapisan tanah, sungai, jalan, dan titik data. Tiap lapisan melayang di atas posisi aslinya, lalu menyatu kembali menjadi peta web.',
    reflection: 'Sudut pandang isometrik menjaga letak sungai dan jembatan tetap mudah diikuti. Garis penunjuk muncul bergantian agar setiap lapisan punya waktu untuk dibaca.'
  },
  sungaiCokelat,
  {
    ...videoDefaults,
    id: 'vid-skintific-5x-ceramide',
    videoKind: categories.ads,
    title: 'SKINTIFIC 5X Ceramide',
    brand: 'SKINTIFIC',
    duration: '0:17',
    image: '/assets/Video/skintific-5x-ceramide.jpg',
    videoSrc: '/assets/Video/skintific-5x-ceramide.mp4',
    objective: 'Memperkenalkan toner, pelembap, dan tabir surya dalam rangkaian SKINTIFIC 5X Ceramide.',
    concept: 'Botol toner berputar di depan latar biru muda. Kamera mendekat ke label, lalu beralih ke tekstur pelembap sebelum percikan air membingkai ketiga produk.',
    reflection: 'Sorot cahaya diagonal mengikuti gerak kemasan. Pada adegan penutup, pantulan di permukaan air dan susunan botol yang berbeda tinggi membuat setiap label tetap terlihat.'
  },
  {
    ...videoDefaults,
    id: 'vid-fore-foreveryone',
    videoKind: categories.ads,
    title: 'FOREveryone',
    brand: 'Fore Coffee',
    duration: '0:15',
    image: '/assets/Video/fore-foreveryone.jpg',
    videoSrc: '/assets/Video/fore-foreveryone.mp4',
    objective: 'Mengenalkan kopi susu satu liter sebagai minuman untuk dinikmati bersama.',
    concept: 'Pertanyaan “Satu liter kopi susu buat siapa?” membuka rangkaian adegan dari tuangan kopi di pagi hari, jeda saat bekerja, hingga obrolan sore bersama teman.',
    reflection: 'Pita hijau menyambungkan adegan di atas latar krem. Botol kembali ke tengah layar di akhir video bersama tulisan FOREveryone.'
  },
  {
    ...videoDefaults,
    id: 'vid-pocari-sweat',
    videoKind: categories.ads,
    title: 'Pocari Sweat',
    brand: 'Pocari Sweat',
    duration: '0:15',
    image: '/assets/Video/pocari-sweat.jpg',
    videoSrc: '/assets/Video/pocari-sweat.mp4',
    objective: 'Membangun kesan dingin dan segar dalam iklan vertikal berdurasi 15 detik.',
    concept: 'Percikan air dan es batu mengelilingi botol di atas permukaan biru. Kamera mendekat ke label, lalu menjauh saat botol berputar di udara.',
    reflection: 'Pergantian antara detail tetesan air dan tampilan botol utuh memberi variasi gerak. Bidikan penutup menempatkan label tepat di tengah percikan air.'
  },
  velixirOrion,
  {
    ...posterDefaults,
    id: 'pos-kelaya',
    brand: 'Kelaya',
    title: 'Hair Treatment Shampoo',
    image: ASSETS.kelaya,
    objective: 'Mengenalkan sampo Kelaya berbahan kemiri dan lidah buaya lewat gaya poster film fantasi.',
    concept: 'Botol hijau berjubah berdiri di antara dinding benteng. Kilat di belakangnya menerangi judul “The Hair That Rules”.',
    reflection: 'Jubah membingkai label sampo, sementara kemiri dan lidah buaya di bagian bawah menghubungkan adegan fantasi dengan isi produk.'
  },
  {
    ...posterDefaults,
    id: 'pos-hyalu-c',
    brand: 'The Originote',
    title: 'Hyalu-C Vitamin C Serum',
    image: ASSETS.hyaluC,
    objective: 'Memudahkan pembaca mengenali varian serum, kandungan utama, dan ukuran botol 20 ml dalam sekali lihat.',
    concept: 'Botol serum bertumpu miring di atas susunan batu. Bunga kecil dan irisan lemon mengulang warna kuning pada label.',
    reflection: 'Judul hitam yang lebar memandu mata ke pipet putih. Ruang di kedua sisi botol memberi tempat untuk keterangan produk.'
  },
  {
    ...posterDefaults,
    id: 'pos-morris-luxury-star',
    brand: 'Morris',
    title: 'Luxury Star Glam Edition',
    image: ASSETS.morris,
    objective: 'Memperkenalkan karakter hangat parfum Morris Luxury Star Glam Edition melalui warna dan tekstur.',
    concept: 'Tali tambang melilit botol eau de parfum di bawah sorot cahaya keemasan. Irisan jeruk, bunga mimosa, dan vanila memberi petunjuk tentang aromanya.',
    reflection: 'Arah tali yang diagonal membawa pandangan ke label biru dan emas. Judul serif dan tulisan tangan membedakan nama parfum dari edisinya.'
  },
  {
    ...posterDefaults,
    id: 'pos-garnier-bright-complete',
    brand: 'Garnier',
    title: 'Bright Complete Vitamin C Booster Serum',
    ratio: '9:16',
    duration: '1080 × 1920 px',
    image: ASSETS.garnier,
    objective: 'Menonjolkan serum vitamin C dalam format vertikal dengan warna yang mudah dikenali di layar ponsel.',
    concept: 'Huruf oranye besar membentuk kata “GLOW” di belakang botol. Potongan jeruk dan bayangan diagonal memberi kesan cahaya pagi.',
    reflection: 'Warna hijau pada keterangan produk mengulang aksen daun dan logo Garnier. Bidang putih di bawah botol menjaga teks tetap terbaca.'
  },
  {
    ...posterDefaults,
    id: 'pos-mykonos-monaco-royale',
    brand: 'Mykonos',
    title: 'Monaco Royale Extrait de Parfum',
    ratio: '9:16',
    duration: '756 × 1344 px',
    image: ASSETS.monacoRoyale,
    objective: 'Menggambarkan daya tarik Monaco Royale melalui adegan dramatis yang berpusat pada botol parfum.',
    concept: 'Siluet tangan dari kedua sisi menjangkau botol yang bercahaya di atas kayu hangus. Bara api mengisi ruang gelap di sekelilingnya.',
    reflection: 'Cahaya keemasan di tepi tangan mengarahkan mata ke botol. Warna yang sama menyatukan judul Monaco Royale dan nama Mykonos di bagian bawah.'
  }
];

// Older browsers may still have the full starter gallery saved alongside uploads.
const sampleIds = new Set([
  'pos-headphone-01', 'pos-kopi-01', 'vid-energi-01', 'vid-skincare-01', 'vid-desk-01'
]);

export function withoutSamples(items) {
  return items.flatMap((item) => {
    const sampleImage = /^\/assets\/img_[0-4]\.jpg$/.test(item.image);
    const hasMedia = item.videoIdbKey || item.videoSrc || item.videoUrl || (item.image && !sampleImage);
    if (sampleIds.has(item.id) && !hasMedia) return [];
    // User uploads could inherit a sample as the default thumbnail.
    return [sampleImage ? { ...item, image: '', hasCustomThumb: false } : item];
  });
}

export const aiToolsList = [
  { name: 'Gemini', img: ASSETS.img_5, bg: 'bg-black' },
  { name: 'ChatGPT', img: ASSETS.img_6, bg: 'bg-transparent' },
  { name: 'Sora', img: ASSETS.img_7, bg: 'bg-transparent' },
  { name: 'Claude', img: ASSETS.img_8, bg: 'bg-[#d97757]' },
  { name: 'Antigravity', img: ASSETS.img_9, bg: 'bg-white' },
  { name: 'Kling AI', img: ASSETS.img_10, bg: 'bg-white' },
  { name: 'Runway', img: ASSETS.img_11, bg: 'bg-white' },
  { name: 'AI Tool', img: ASSETS.img_12, bg: 'bg-white' },
  { name: 'Veo / Flow', img: ASSETS.img_13, bg: 'bg-black' },
  { name: 'AI Tool', img: ASSETS.img_14, bg: 'bg-black' }
];
