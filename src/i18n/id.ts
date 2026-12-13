// Teks Bahasa Indonesia. Bentuknya harus sama dengan ./en.ts.
import type { Messages } from './en'

type Service = Messages['services']['va']

const va: Service = {
  nav: 'Asisten Virtual Eksekutif',
  number: '01',
  eyebrow: 'Asisten Virtual Eksekutif & Operasional Jakarta',
  title: 'Kantor eksekutif Anda di Jakarta,',
  titleAccent: 'tanpa harus membukanya.',
  summary:
    'Asisten eksekutif di Jakarta untuk email, kalender, riset, vendor, dan kunjungan Anda. Anda bekerja dengan satu orang, yaitu Happy.',
  audience: ['Pendiri dan CEO asing', 'Direktur regional', 'Eksekutif yang sering ke Indonesia'],
  problems: [
    'Email dan kalender Anda tersebar di tiga zona waktu dan tidak pernah benar-benar beres.',
    'Vendor di Jakarta sulit dihubungi, lambat mengonfirmasi, atau perlu ditindaklanjuti dalam bahasa Indonesia.',
    'Setiap kunjungan ke Indonesia berarti berjam-jam perencanaan dan perubahan mendadak.',
    'Tugas-tugas lokal kecil terus jatuh ke Anda — atau tidak diurus siapa pun.',
  ],
  outcome:
    'Anda memulai hari dengan email yang rapi, jadwal yang sudah dikonfirmasi, dan tugas lokal yang sudah berjalan. Waktu Anda untuk mengambil keputusan, bukan untuk administrasi.',
  scope: [
    { title: 'Pengelolaan email & kalender', text: 'Penyortiran harian, balasan email rutin, dan penjadwalan rapat di jam Eropa dan Asia.' },
    { title: 'Riset pasar', text: 'Pemasok, tempat, mitra, dan pesaing — dibandingkan dalam satu halaman agar Anda cepat memutuskan.' },
    { title: 'Dokumentasi SOP', text: 'Proses rutin Anda ditulis langkah demi langkah, agar tugas berjalan sama setiap kali.' },
    { title: 'Koordinasi vendor Jakarta', text: 'Penawaran, pemesanan, tindak lanjut, dan konfirmasi dengan vendor lokal, dalam bahasa Indonesia.' },
    { title: 'Kunjungan & perjalanan eksekutif', text: 'Tiket, hotel, sopir, tempat rapat, dan rencana harian selama Anda di Indonesia.' },
  ],
  scopeTitle: 'Yang bisa ditangani asisten eksekutif Anda',
  cardScope: ['Pengelolaan email & kalender', 'Koordinasi vendor Jakarta', 'Perencanaan kunjungan eksekutif'],
  pricing: {
    title: 'Paket yang jelas. Tanpa ikatan.',
    note: 'Mulai dengan Paket Uji Coba. Jika cocok, lanjutkan ke retainer bulanan dengan asisten yang sama.',
    plans: [
      { name: 'Paket Uji Coba', price: '$300', unit: '10 jam, satu kali', detail: 'Coba cara kerja kami pada tugas nyata sebelum berkomitmen.' },
      { name: 'Starter', price: '$550', unit: 'per bulan · 20 jam', detail: 'Dukungan mingguan untuk email, kalender, dan tugas lokal.', featured: true },
      { name: 'Growth', price: '$1.050', unit: 'per bulan · 40 jam', detail: 'Dukungan harian untuk eksekutif sibuk, proyek, dan kunjungan.' },
    ],
    terms: ['Paket bulanan dapat diubah atau dihentikan dengan pemberitahuan', 'NDA tersedia atas permintaan'],
  },
  upsell: {
    eyebrow: 'Setelah Paket Uji Coba',
    title: 'Lanjutkan dengan retainer bulanan.',
    text: 'Sebagian besar persiapan — mempelajari alat, kontak, dan preferensi Anda — terjadi selama uji coba. Retainer menjaga pengetahuan itu tetap bekerja untuk Anda setiap minggu.',
  },
  faqTitle: 'Sebelum memilih asisten eksekutif di Jakarta',
  faq: [
    { q: 'Bagaimana dengan perbedaan waktu?', a: 'Jakarta (WIB, UTC+7) lima sampai enam jam lebih awal dari Eropa Tengah. Banyak pekerjaan rutin sudah selesai sebelum pagi Anda dimulai, dan tetap ada waktu bersama untuk panggilan di pagi hari Anda. Singapura satu jam lebih awal dari Jakarta dan Sydney tiga sampai empat jam, jadi panggilan tetap bisa dilakukan di hari kerja yang sama.' },
    { q: 'Alat apa yang digunakan?', a: 'Alat Anda. Gmail, Outlook, Google Workspace, Microsoft 365, Notion, Slack, dan WhatsApp semuanya bisa. Akses dan izin disepakati sebelum mulai.' },
    { q: 'Bagaimana informasi saya dilindungi?', a: 'Email, file, dan kontak Anda tetap rahasia. NDA dapat ditandatangani sebelum pekerjaan dimulai.' },
    { q: 'Bagaimana dengan jam yang tidak terpakai?', a: 'Hal ini disepakati di awal. Tujuannya sederhana: Anda membayar dukungan yang benar-benar Anda gunakan.' },
  ],
  closing: { title: 'Ceritakan apa yang', accent: 'sedang Anda tangani.', text: 'Dalam 15 menit kita bisa menentukan apa yang sebaiknya diserahkan lebih dulu, dan apakah saya orang yang tepat.' },
  seo: {
    title: 'Asisten Virtual Eksekutif di Jakarta',
    description:
      'Asisten virtual eksekutif di Jakarta untuk pendiri dan CEO asing: email, kalender, riset, koordinasi vendor, dan perjalanan eksekutif.',
  },
}

const b2b: Service = {
  nav: 'Penjualan B2B & Masuk Pasar',
  number: '02',
  eyebrow: 'Dukungan Penjualan B2B & Masuk Pasar',
  title: 'Buka pintu yang tepat',
  titleAccent: 'di Indonesia.',
  summary:
    'Pemetaan pemangku kepentingan, outreach dua bahasa, dan pengaturan rapat untuk perusahaan yang menguji atau memasuki pasar Indonesia.',
  audience: ['Direktur ekspor', 'VP Commercial dan pemimpin penjualan', 'Pemimpin ekspansi internasional', 'Perusahaan teknologi perhotelan'],
  problems: [
    'Minat terhadap Indonesia tinggi, tetapi daya tarik lokal lambat.',
    'Outreach dalam bahasa Inggris hanya dibalas diam yang sopan.',
    'Anda belum tahu siapa yang benar-benar mengambil keputusan di perusahaan lokal.',
    'Membangun kepercayaan dengan pihak Indonesia butuh waktu yang tidak Anda miliki di lapangan.',
  ],
  outcome:
    'Anda mendapat gambaran jelas tentang siapa yang penting di pasar Anda, percakapan dalam bahasa dan nada yang tepat, dan rapat nyata di kalender Anda — sebelum merekrut staf lokal.',
  scope: [
    { title: 'Pemetaan pemangku kepentingan', text: 'Daftar perusahaan dan pengambil keputusan yang sesuai dengan penawaran Anda, hasil riset.' },
    { title: 'Outreach dua bahasa', text: 'Pesan pertama ditulis dan dikirim dalam bahasa Inggris atau Indonesia, sesuai nada bisnis lokal.' },
    { title: 'Tindak lanjut LinkedIn & WhatsApp', text: 'Tindak lanjut yang sabar dan sopan di saluran yang benar-benar dipakai profesional Indonesia.' },
    { title: 'Pengaturan rapat', text: 'Panggilan dan pertemuan langsung dikonfirmasi, disiapkan, dan dimasukkan ke kalender Anda.' },
    { title: 'Validasi masuk pasar', text: 'Masukan jujur dari pasar tentang penawaran, harga, dan kecocokan Anda.' },
  ],
  scopeTitle: 'Yang termasuk dalam dukungan masuk pasar',
  cardScope: ['Pemetaan pemangku kepentingan', 'Outreach & tindak lanjut dua bahasa', 'Pengaturan rapat'],
  pricing: {
    title: 'Mulai dengan sprint. Berkembang dengan retainer.',
    note: 'Setiap pasar berbeda, jadi harga disepakati setelah panggilan singkat tentang penawaran dan tujuan Anda. Anda menerima ruang lingkup tertulis dan biaya tetap sebelum pekerjaan dimulai.',
    plans: [
      { name: 'Sprint Validasi 72 Jam', price: 'Biaya tetap', figure: '72 jam', unit: 'ditawarkan setelah panggilan', detail: 'Tinjauan awal yang fokus: peta pemangku kepentingan, contoh outreach, dan sinyal pasar awal dalam tiga hari kerja.', featured: true },
      { name: 'Retainer Bulanan', price: 'Khusus', unit: 'disesuaikan dengan target Anda', detail: 'Outreach, tindak lanjut, dan pengaturan rapat berkelanjutan, dilaporkan setiap minggu.' },
    ],
    terms: ['Penawaran dalam USD', 'Ruang lingkup tertulis sebelum mulai', 'Laporan kemajuan mingguan'],
  },
  upsell: {
    eyebrow: 'Ingin menjalankan outreach sendiri?',
    title: 'Gunakan B2B Outreach Template Vault.',
    text: 'Struktur yang sama di balik outreach kami — playbook yang dapat diedit dan pelacak pipeline — siap untuk tim Anda.',
    link: 'Lihat Template Vault',
  },
  faqTitle: 'Sebelum mulai menjual di Indonesia',
  faq: [
    { q: 'Industri apa yang dilayani?', a: 'Perusahaan B2B yang menjual ke Indonesia, termasuk teknologi perhotelan. Jika pembeli Anda adalah bisnis di Indonesia, panggilan singkat akan segera menunjukkan apakah ada kecocokan.' },
    { q: 'Apakah rapat atau penjualan dijamin?', a: 'Tidak ada mitra jujur yang bisa menjaminnya. Yang Anda dapatkan adalah target yang cermat, outreach dengan bahasa dan nada yang tepat, tindak lanjut yang konsisten, dan laporan mingguan yang jelas.' },
    { q: 'Siapa yang berbicara atas nama perusahaan saya?', a: 'Pesan dan cara memperkenalkan perusahaan Anda disepakati sebelum outreach dimulai. Tidak ada yang dikirim atas nama Anda tanpa persetujuan Anda.' },
  ],
  closing: { title: 'Ceritakan apa yang Anda jual,', accent: 'dan kepada siapa.', text: 'Panggilan singkat cukup untuk melihat apakah pembeli Anda ada di sini dan cara terbaik menjangkau mereka.' },
  seo: {
    title: 'Dukungan Penjualan B2B & Masuk Pasar Indonesia',
    description:
      'Pemetaan pemangku kepentingan, outreach dua bahasa Inggris/Indonesia, dan pengaturan rapat untuk perusahaan asing yang memasuki Indonesia. Mulai dengan sprint 72 jam.',
  },
}

const bahasa: Service = {
  nav: 'Les Bahasa Indonesia',
  number: '03',
  eyebrow: 'Les Bahasa Indonesia',
  title: 'Berbicara dengan Indonesia',
  titleAccent: 'dalam bahasanya sendiri.',
  summary:
    'Les Bahasa Indonesia privat dan korporat untuk bisnis: rapat, negosiasi yang sopan, etika, dan kehidupan sehari-hari di Jakarta dan Bali.',
  audience: ['Country manager ekspatriat', 'Direktur yang pindah ke Indonesia', 'Pelaku perjalanan bisnis rutin'],
  problems: [
    'Anda memimpin tim di Indonesia tetapi masih bergantung pada penerjemah.',
    'Rapat terasa formal sampai seseorang beralih ke bahasa Indonesia.',
    'Anda tidak yakin cara tidak setuju, bernegosiasi, atau menolak dengan sopan.',
    'Kehidupan sehari-hari — sopir, restoran, kantor — lebih sulit dari seharusnya.',
  ],
  outcome:
    'Anda berbicara lebih percaya diri dalam rapat dan kehidupan sehari-hari, memahami etika di balik kata-kata, dan membangun kepercayaan lebih cepat dengan rekan dan mitra Indonesia.',
  scope: [
    { title: 'Sesi online privat', text: 'Pelajaran yang disusun sesuai peran, rapat, dan tujuan Anda.' },
    { title: 'Sesi bahasa korporat', text: 'Sesi untuk manajer dan tim yang pindah ke atau bekerja dengan Indonesia.' },
    { title: 'Jadwal fleksibel', text: 'Waktu yang cocok untuk kalender Eropa dan Asia.' },
    { title: 'Pelatihan etika kerja', text: 'Hierarki, sapaan, dan negosiasi yang sopan — budaya di balik bahasa.' },
  ],
  scopeTitle: 'Yang termasuk dalam les',
  cardScope: ['Sesi online privat', 'Bahasa bisnis & negosiasi', 'Pelatihan etika kerja'],
  pricing: {
    title: 'Harga per jam yang sederhana.',
    note: 'Pesan sesi uji coba terlebih dahulu. Kita sepakati rencana dan jadwal yang sesuai dengan tujuan Anda.',
    plans: [
      { name: 'Sesi hari kerja', price: 'Mulai $10', unit: 'per jam', detail: 'Senin sampai Jumat, online.', featured: true },
      { name: 'Sesi akhir pekan', price: 'Mulai $20', unit: 'per jam', detail: 'Sabtu dan Minggu, online.' },
    ],
    terms: ['Pembayaran paling lambat tiga hari sebelum sesi', 'Harga grup korporat atas permintaan'],
  },
  upsell: {
    eyebrow: 'Untuk perusahaan yang merelokasi staf',
    title: 'Corporate Expat Onboarding Bundle.',
    text: 'Sesi bahasa dan pelatihan etika untuk direktur dan manajer yang pindah ke Indonesia, direncanakan untuk bulan-bulan pertama mereka. Minta proposal.',
  },
  faqTitle: 'Sebelum pelajaran pertama Anda',
  faq: [
    { q: 'Saya benar-benar pemula. Apakah tidak apa-apa?', a: 'Tentu. Pelajaran dimulai dari kemampuan Anda saat ini dan fokus pada apa yang paling Anda butuhkan untuk kerja dan kehidupan sehari-hari.' },
    { q: 'Kapan saya membayar?', a: 'Pembayaran dilakukan tiga hari sebelum setiap sesi, agar jadwal Anda tetap terjamin.' },
    { q: 'Bisakah perusahaan membayar les untuk tim kami?', a: 'Bisa. Sesi korporat dan Expat Onboarding Bundle dapat ditagihkan ke perusahaan Anda.' },
  ],
  closing: { title: 'Mulai dengan satu pelajaran,', accent: 'dan rasakan sendiri.', text: 'Ceritakan pekerjaan dan kemampuan Anda, meskipun masih nol. Kita susun rencananya dari sana.' },
  seo: {
    title: 'Les Bahasa Indonesia Bisnis untuk Ekspatriat',
    description:
      'Les Bahasa Indonesia online untuk direktur ekspatriat dan pelaku perjalanan bisnis: rapat, negosiasi, dan etika kerja.',
  },
}

export const id: Messages = {
  meta: {
    siteName: 'Work With Happy',
    homeTitle: 'Asisten Eksekutif & Dukungan Lokal Jakarta | Work With Happy',
    description:
      'Jalani Jakarta dan Indonesia dengan percaya diri. Bantuan eksekutif tepercaya, koordinasi lokal, dan dukungan pribadi dari Happy Gultom.',
    organization:
      'Asisten virtual eksekutif, dukungan masuk pasar B2B, dan les Bahasa Indonesia dari Jakarta. Membantu profesional internasional menjalankan bisnis di Indonesia dengan percaya diri.',
  },

  common: {
    skip: 'Langsung ke konten',
    learnMore: 'Selengkapnya',
    readMore: 'Baca',
    viewAll: 'Lihat semua wawasan',
    whoFor: 'Untuk siapa',
    included: 'Yang termasuk',
    problem: 'Tantangannya',
    outcome: 'Hasilnya',
    pricing: 'Harga',
    faq: 'Pertanyaan',
    inPreparation: 'Sedang disiapkan',
    minRead: 'Panduan terencana',
    home: 'Beranda',
    services: 'Layanan',
    resources: 'Sumber daya',
  },

  cta: {
    discovery: 'Jadwalkan Panggilan 15 Menit',
    discoveryShort: 'Jadwalkan Panggilan',
    marketEntry: 'Jadwalkan Panggilan Masuk Pasar',
    language: 'Pesan Sesi Bahasa Uji Coba',
    vault: 'Unduh Bundel Sekarang',
    vaultManual: 'Minta Bundelnya',
    contact: 'Hubungi Happy',
    explore: 'Lihat Layanan Kami',
    final: 'Jadwalkan Panggilan Anda',
  },

  price: {
    show: 'Lihat harganya',
    showQuoted: 'Lihat cara kami menentukan harga',
    choose: 'Pilih paket',
    currency: 'Harga dalam dolar AS',
    orCall: 'Atau telepon Happy di',
    close: 'Tutup harga',
    invite: {
      va: { title: 'Bicara dulu dengan Happy sebelum memutuskan.', text: 'Panggilan 15 menit cukup untuk melihat apakah paket ini cocok dengan pekerjaan Anda, atau paket lain lebih sesuai.' },
      b2b: { title: 'Penawaran dimulai dari panggilan singkat.', text: 'Ceritakan penawaran dan tujuan Anda kepada Happy. Anda menerima ruang lingkup tertulis dan biaya tetap sebelum pekerjaan dimulai.' },
      bahasa: { title: 'Kenalan dengan Happy di sesi uji coba.', text: 'Rasakan dulu suasana belajarnya, lalu sepakati rencana dan jadwal yang sesuai dengan tujuan Anda.' },
      vault: { title: 'Tanya Happy sebelum membeli.', text: 'Belum yakin Vault cocok untuk tim Anda? Kirim pesan atau telepon, dan bicarakan dulu.' },
    },
  },

  messages: {
    discovery: 'Halo Happy, saya ingin menjadwalkan panggilan 15 menit tentang dukungan eksekutif di Jakarta.',
    marketEntry: 'Halo Happy, saya ingin menjadwalkan panggilan tentang masuk ke pasar Indonesia.',
    language: 'Halo Happy, saya ingin memesan sesi uji coba Bahasa Indonesia.',
    vault: 'Halo Happy, saya ingin membeli B2B Outreach Template Vault ($29).',
    contact: 'Halo Happy, saya ingin berdiskusi tentang kerja sama.',
    plan: 'Saya sedang melihat: {plan}.',
  },

  nav: {
    main: 'Utama',
    homeLabel: 'Work With Happy — beranda',
    services: 'Layanan',
    servicesOverview: 'Semua layanan',
    resources: 'Sumber daya',
    insights: 'Wawasan',
    insightsDesc: 'Panduan berbisnis di Indonesia',
    vault: 'B2B Template Vault',
    vaultDesc: 'Playbook outreach & pelacak pipeline',
    about: 'Tentang Happy',
    contact: 'Kontak',
    menu: 'Menu',
    close: 'Tutup menu',
    language: 'Bahasa',
    serviceDesc: {
      va: 'Email, kalender, vendor & kunjungan',
      b2b: 'Pemetaan & outreach',
      bahasa: 'Bahasa bisnis & etika',
    },
  },

  footer: {
    tagline: 'Asisten dan mitra lokal tepercaya Anda di Indonesia.',
    bridge: 'Jakarta · Eropa · Asia Pasifik',
    explore: 'Jelajahi',
    connect: 'Terhubung',
    based: 'Berbasis di Jakarta, Indonesia (WIB, UTC+7)',
    rights: 'Hak cipta dilindungi.',
  },

  home: {
    hero: {
      eyebrow: 'Bantuan eksekutif & dukungan lokal Jakarta',
      title: 'Asisten dan mitra lokal tepercaya Anda',
      titleAccent: 'di Indonesia.',
      text: 'Happy membantu eksekutif dan pendiri internasional bekerja di Jakarta dengan percaya diri: kalender, vendor, kunjungan, dan kebiasaan lokal yang jarang dijelaskan.',
      caption: 'Happy Gultom, Pendiri',
      clockLabel: 'Bekerja lintas zona waktu',
    },
    intro: {
      eyebrow: 'Mengapa kami ada',
      statement: 'Indonesia menghargai mereka yang datang',
      statementAccent: 'dengan persiapan, kesabaran, dan jaringan yang baik.',
      paragraphs: [
        'Jika Anda baru di Jakarta, hal kecil bisa memakan waktu lebih lama dari seharusnya. Vendor tiba-tiba diam. “Ya” ternyata berarti “mungkin”. Tidak ada yang memberi tahu harus bertanya kepada siapa.',
        'Anda tidak harus memahami semuanya sendirian. Happy adalah satu orang yang bisa diandalkan di Jakarta, yang memahami cara kerja Anda dan cara kerja Indonesia, dan bisa Anda tanyai tentang keduanya.',
      ],
      link: 'Cara kerja dukungan lokal di Jakarta',
      pillars: [
        { title: 'Bahasa', text: 'Bahasa Indonesia asli, bahasa Inggris fasih. Tidak ada yang hilang di antaranya.' },
        { title: 'Waktu', text: 'Jakarta memulai hari lebih awal dari Eropa, dan berbagi jam kerja dengan Singapura dan Australia.' },
        { title: 'Budaya', text: 'Etika dan hubungan lokal, ditangani dengan cermat.' },
      ],
    },
    services: {
      eyebrow: 'Layanan',
      title: 'Tiga cara kami membantu Anda',
      titleAccent: 'bekerja di Indonesia.',
      lede: 'Layanan terpisah, satu standar pelayanan. Mulai dari yang Anda butuhkan hari ini — semuanya saling melengkapi seiring Anda berkembang.',
    },
    why: {
      eyebrow: 'Mengapa Work With Happy',
      title: 'Pengetahuan lokal.',
      titleAccent: 'Standar internasional.',
      items: [
        { title: 'Keahlian berbasis Indonesia', text: 'Hadir di Jakarta, dengan pengetahuan langsung tentang cara bisnis lokal berjalan.' },
        { title: 'Komunikasi dua bahasa', text: 'Bahasa Inggris yang jelas untuk Anda, bahasa Indonesia yang alami untuk mitra, vendor, dan tim Anda.' },
        { title: 'Jam kerja yang cocok', text: 'Pekerjaan berjalan sebelum Eropa bangun, dan di hari yang sama untuk Singapura dan Australia.' },
        { title: 'Kefasihan budaya', text: 'Hierarki, nada, dan waktu ditangani dengan benar — agar kepercayaan tumbuh lebih cepat.' },
        { title: 'Dukungan pribadi & bertanggung jawab', text: 'Anda bekerja langsung dengan Happy. Tanpa call center, tanpa serah terima anonim.' },
      ],
    },
    founder: {
      eyebrow: 'Kenali pendirinya',
      title: 'Halo, saya Happy.',
      paragraphs: [
        'Selama 13 tahun saya bekerja di bagian penjualan hotel bintang lima, melayani tamu yang memperhatikan setiap detail — di mana tidak ada yang boleh terlambat dan semuanya harus benar sejak awal.',
        'Kini saya membawa standar yang sama untuk profesional internasional yang bekerja dengan Indonesia. Saat bekerja dengan saya, Anda bekerja langsung dengan saya: satu orang tepercaya yang memahami bisnis Anda dan memahami Jakarta.',
      ],
      signature: 'Happy Gultom',
      role: 'Pendiri, Work With Happy',
      link: 'Baca kisah Happy',
    },
    vault: {
      eyebrow: 'Produk digital',
      title: 'B2B Outreach',
      titleAccent: 'Template Vault.',
      text: 'Sistem outreach siap pakai untuk tim penjualan internasional dan pendiri. Edit, sesuaikan dengan merek Anda, dan mulai kampanye berikutnya hari ini.',
      link: 'Lihat isinya',
    },
    insights: {
      eyebrow: 'Wawasan',
      title: 'Panduan praktis untuk',
      titleAccent: 'berbisnis di Indonesia.',
      lede: 'Panduan yang jelas dan berbasis pengalaman tentang operasional, masuk pasar, budaya, dan bahasa. Artikel ditulis dalam bahasa Inggris.',
    },
    final: {
      title: 'Mari buat Jakarta',
      titleAccent: 'lebih mudah.',
      text: 'Panggilan singkat tanpa kewajiban adalah cara terbaik untuk memulai. Ceritakan kebutuhan Anda, dan saya akan menjawab dengan jujur bagaimana saya bisa membantu.',
    },
  },

  servicesPage: {
    eyebrow: 'Layanan',
    title: 'Dukungan untuk setiap tahap',
    titleAccent: 'pekerjaan Anda di Indonesia.',
    lede: 'Jalankan operasional, perluas jaringan, dan kuasai bahasanya. Tiga layanan fokus, diberikan secara pribadi dari Jakarta.',
    seo: {
      title: 'Layanan untuk Eksekutif di Indonesia',
      description:
        'Asisten eksekutif, dukungan lokal Jakarta, masuk pasar B2B, dan les Bahasa Indonesia bisnis, diberikan langsung oleh Happy Gultom di Jakarta.',
    },
    jakarta: {
      title: 'Lebih membutuhkan seseorang di lapangan?',
      text: 'Urusan vendor, kunjungan, dan kebutuhan praktis sehari-hari di Jakarta termasuk dalam dukungan eksekutif. Lihat seperti apa praktiknya.',
    },
    process: {
      eyebrow: 'Cara memulai',
      title: 'Awal yang jelas,',
      titleAccent: 'dalam tiga langkah.',
      steps: [
        { title: 'Panggilan singkat', text: 'Panggilan 15 menit tentang tujuan, jadwal, dan kebutuhan utama Anda.' },
        { title: 'Proposal tertulis', text: 'Ruang lingkup dan harga yang jelas secara tertulis, biasanya dalam 24 jam.' },
        { title: 'Pekerjaan dimulai', text: 'Kami menyiapkan akses, menyepakati cara berkomunikasi, lalu mulai bekerja.' },
      ],
    },
    unsure: {
      title: 'Belum yakin layanan mana yang cocok?',
      text: 'Ceritakan apa yang ingin Anda capai di Indonesia. Saya akan menunjukkan titik awal yang tepat — meskipun itu bukan salah satu layanan saya.',
    },
  },

  services: { va, b2b, bahasa },

  jakarta: {
    nav: 'Dukungan Lokal Jakarta',
    navDesc: 'Vendor, kunjungan & bantuan praktis',
    eyebrow: 'Dukungan lokal Jakarta',
    title: 'Seseorang di Jakarta',
    titleAccent: 'yang bisa Anda tanya.',
    lede: 'Dukungan lokal untuk eksekutif asing, pendiri, dan pelaku perjalanan bisnis. Happy mengurus vendor, menyiapkan kunjungan Anda, dan menjelaskan cara kerja di sini dengan jelas.',
    audience: ['Pendiri asing', 'Direktur regional', 'Eksekutif yang pindah ke Jakarta', 'Pelaku perjalanan bisnis'],
    linkFromVa: 'Selengkapnya tentang dukungan lokal di Jakarta',
    situations: {
      title: 'Saat Jakarta terasa rumit',
      lede: 'Mungkin beberapa di antaranya terasa akrab.',
      items: [
        { when: 'Vendor berhenti membalas email Anda.', then: 'Happy menindaklanjuti dalam bahasa Indonesia, lewat saluran yang benar-benar dipakai vendor, lalu memberi tahu Anda posisinya dengan jelas.' },
        { when: 'Anda tiba hari Senin dengan empat rapat di berbagai penjuru kota.', then: 'Hotel, sopir, dan tempat rapat diatur mengikuti jadwal Anda, dengan memperhitungkan lalu lintas Jakarta. Anda menerima rencana untuk setiap hari.' },
        { when: 'Anda punya tiga penawaran dan tidak tahu mana yang wajar.', then: 'Anda menerima perbandingannya dalam satu halaman berbahasa Inggris, beserta pertanyaan yang perlu diajukan sebelum memilih.' },
        { when: 'Seseorang sudah bilang ya, tetapi tidak ada yang berjalan.', then: 'Happy dapat membantu Anda memahami jawabannya, dan menyarankan cara yang sopan untuk mencari tahu keadaan sebenarnya.' },
      ],
    },
    scope: {
      title: 'Yang bisa Happy lakukan untuk Anda di Jakarta',
      items: [
        'Menghubungi, memberi arahan, dan menindaklanjuti vendor Jakarta dalam bahasa Indonesia',
        'Mengumpulkan penawaran dan membandingkannya dalam bahasa Inggris',
        'Merencanakan kunjungan: tiket, hotel, sopir, tempat rapat, dan jadwal harian',
        'Mencari pemasok, tempat, dan layanan lokal',
        'Menjelaskan kebiasaan, sapaan, dan etika bisnis setempat',
      ],
    },
    limits: {
      title: 'Yang membutuhkan spesialis',
      text: 'Nasihat hukum, pajak, imigrasi, dan visa tidak termasuk dalam layanan ini. Pertanyaan tersebut sebaiknya dijawab oleh profesional berlisensi.',
    },
    booking: {
      title: 'Dipesan sebagai bagian dari dukungan eksekutif',
      text: 'Dukungan lokal memakai jam dan paket yang sama dengan layanan asisten eksekutif. Mulai dengan Paket Uji Coba, dan gunakan untuk satu kunjungan atau satu vendor yang sulit.',
      link: 'Lihat layanan asisten eksekutif',
    },
    faqTitle: 'Sebelum Anda menghubungi',
    faq: [
      { q: 'Apakah saya harus tinggal di Jakarta?', a: 'Tidak. Dukungan lokal cocok baik jika Anda tinggal di sini, sering berkunjung, maupun mengurus semuanya dari luar negeri.' },
      { q: 'Bisakah Anda membantu saya pindah ke Jakarta?', a: 'Happy dapat membantu riset, vendor, dan pertanyaan praktis seputar kepindahan Anda. Visa, izin kerja, dan pengiriman barang membutuhkan perusahaan spesialis.' },
      { q: 'Bisakah saya juga menyerahkan email dan kalender?', a: 'Bisa. Layanan dan orangnya sama, jadi jam Anda dapat dipakai untuk keduanya.' },
    ],
    closing: { title: 'Mari buat Jakarta', accent: 'lebih mudah.', text: 'Ceritakan apa yang ingin Anda selesaikan. Saya akan menjawab dengan jujur apakah saya bisa membantu.' },
    seo: {
      title: 'Dukungan Lokal Jakarta untuk Eksekutif',
      description:
        'Asisten lokal tepercaya di Jakarta untuk eksekutif asing dan pelaku perjalanan bisnis: vendor, kunjungan, penawaran, dan jawaban yang jelas.',
    },
  },

  vaMorning: {
    eyebrow: 'Seperti apa hasilnya',
    title: 'Pagi Anda,',
    titleAccent: 'sudah beres.',
    lede: 'Contoh satu hari. Jakarta lima sampai enam jam lebih awal dari Eropa Tengah, jadi semua ini selesai sebelum Anda membuka laptop.',
    timeSub: 'Jakarta',
    awaySub: 'Berlin',
    timeline: [
      { wib: '07:00', away: '01:00', task: 'Email dirapikan', detail: 'Email rutin dibalas. Tiga ditandai untuk keputusan Anda.' },
      { wib: '09:30', away: '03:30', task: 'Rapat dikonfirmasi', detail: 'Panggilan hari Selasa dikonfirmasi, agenda terkirim.' },
      { wib: '11:00', away: '05:00', task: 'Tindak lanjut vendor', detail: 'Dua penawaran dari Jakarta diterima dan dibandingkan.' },
      { wib: '13:00', away: '07:00', task: 'Kunjungan direncanakan', detail: 'Hotel, sopir, dan tempat rapat untuk kunjungan Jakarta Anda sudah dipesan.' },
      { wib: '14:30', away: '08:30', task: 'Ringkasan harian terkirim', detail: 'Satu pesan singkat: selesai, tertunda, dan yang butuh Anda.' },
    ],
  },

  vault: {
    eyebrow: 'Produk digital · B2B Outreach Template Vault',
    title: 'Outreach yang terdengar tepat,',
    titleAccent: 'sejak pesan pertama.',
    lede: 'Sistem outreach yang dapat diedit untuk tim penjualan B2B internasional, pendiri, dan manajer ekspansi. Semua yang Anda perlukan untuk merencanakan, menulis, dan melacak kampanye berikutnya.',
    priceLabel: 'Harga peluncuran',
    referenceLabel: 'Nilai referensi',
    price: '$29',
    reference: '$49',
    priceNote: 'Pembayaran satu kali · USD',
    manualNote: 'Kirim pesan dan Anda akan menerima detail pembayaran serta file secara langsung.',
    audienceTitle: 'Dibuat untuk',
    audience: ['Tim penjualan B2B internasional', 'Pendiri yang melakukan outreach sendiri', 'Manajer ekspansi dan kemitraan'],
    insideTitle: 'Yang Anda terima',
    inside: [
      { count: '7', title: 'Modul playbook Word', text: 'Playbook yang dapat diedit dalam tujuh modul, siap disesuaikan dengan produk, pasar, dan gaya Anda.', format: '.docx' },
      { count: '4', title: 'Aset visual animasi', text: 'Empat visual animasi agar outreach dan presentasi Anda lebih menonjol.', format: 'File visual' },
      { count: '4', title: 'Tab pelacak pipeline Excel', text: 'Pelacak empat tab untuk mengikuti setiap kontak dari pesan pertama hingga rapat.', format: '.xlsx' },
    ],
    valueTitle: 'Mengapa ini membantu',
    value: [
      'Mulai kampanye dalam hitungan jam, bukan membuat template dari nol.',
      'Beri seluruh tim satu struktur dan nada yang konsisten.',
      'Lihat pipeline Anda dengan jelas dan jangan pernah lupa menindaklanjuti.',
    ],
    upsell: {
      eyebrow: 'Termasuk dalam pembelian',
      title: 'Tinjauan gratis 15 menit.',
      text: 'Setelah menggunakan Vault, jadwalkan tinjauan gratis 15 menit atas outreach Anda. Jika Anda ingin bantuan langsung, kita bisa membicarakan retainer bulanan.',
    },
    faq: [
      { q: 'Perangkat lunak apa yang dibutuhkan?', a: 'Microsoft Word dan Excel, atau program apa pun yang dapat membuka file .docx dan .xlsx, seperti Google Docs dan Google Sheets.' },
      { q: 'Bisakah saya mengedit dan memberi merek pada template?', a: 'Bisa. Semuanya dapat diedit sepenuhnya untuk digunakan di perusahaan Anda.' },
      { q: 'Apakah hanya untuk Indonesia?', a: 'Tidak. Strukturnya cocok untuk outreach B2B apa pun, dibentuk dari pengalaman di pasar Indonesia dan Asia Tenggara.' },
    ],
    seo: {
      title: 'B2B Outreach Template Vault',
      description:
        'Sistem outreach B2B yang dapat diedit: playbook Word tujuh modul, empat aset visual animasi, dan pelacak pipeline Excel empat tab.',
    },
  },

  insights: {
    eyebrow: 'Wawasan',
    title: 'Berbisnis di Indonesia,',
    titleAccent: 'dijelaskan dengan jelas.',
    lede: 'Panduan praktis untuk pendiri, eksekutif, dan tim masuk pasar. Panduan baru sedang disiapkan dalam bahasa Inggris — masing-masing terhubung ke layanan yang menerapkannya.',
    all: 'Semua topik',
    seo: {
      title: 'Panduan Berbisnis di Indonesia',
      description:
        'Panduan praktis tentang operasional, masuk pasar, etika bisnis, dan Bahasa Indonesia untuk profesional internasional yang bekerja dengan Indonesia.',
    },
  },

  article: {
    covers: 'Isi panduan ini',
    statusTitle: 'Panduan ini sedang ditulis.',
    statusText: 'Ingin menerimanya saat siap — atau butuh jawaban lebih cepat? Kirim pesan ke Happy.',
    statusCta: 'Tanya Happy sekarang',
    relatedEyebrow: 'Terapkan dalam praktik',
    more: 'Wawasan lainnya',
  },

  notes: {
    va: { title: 'Yang Anda bagikan tetap aman bersama saya.', text: 'Email, berkas, dan kontak Anda tetap rahasia. Jika Anda memerlukan NDA, kita tanda tangani sebelum pekerjaan dimulai.' },
    jakarta: { title: 'Tidak ada pertanyaan yang terlalu kecil.', text: 'Jika ada yang membingungkan di sini, tanyakan saja. Biasanya sederhana setelah dijelaskan.' },
    b2b: { title: 'Anda selalu tahu perkembangannya.', text: 'Ruang lingkup, harga, dan laporan yang jelas. Tanpa kejutan.' },
    bahasa: { title: 'Kita mulai dari keseharian Anda.', text: 'Peran, rapat, dan tujuan Anda. Setiap pelajaran saya susun dari sana.' },
    contact: { title: 'Pesan Anda langsung ke saya.', text: 'Anda bekerja langsung dengan saya. Tanpa call center, tanpa dioper ke orang lain.' },
    price: { title: 'Tanpa kejutan, saya janji.', text: 'Ruang lingkup dan harga yang jelas, disepakati sebelum kita mulai.' },
  },

  about: {
    eyebrow: 'Tentang Happy',
    title: 'Standar bintang lima,',
    titleAccent: 'untuk bisnis Anda di Indonesia.',
    lede: 'Work With Happy didirikan oleh Happy Gultom untuk memberi profesional internasional satu orang yang tepercaya dan cakap di Indonesia.',
    photoAlt: 'Happy Gultom duduk di atas kubus putih dengan blazer putih, tersenyum kepada Anda',
    story: {
      eyebrow: 'Kisahnya',
      paragraphs: [
        'Selama 13 tahun, saya bekerja di bagian penjualan hotel bintang lima. Tamu saya termasuk delegasi pemerintah dan kedutaan — orang-orang yang memperhatikan setiap detail dan tidak menoleransi keterlambatan.',
        'Pekerjaan itu mengajari saya apa yang dibutuhkan profesional internasional saat datang ke Indonesia: seseorang yang memahami standar mereka, berbicara dalam bahasa mereka, dan tahu bagaimana segala sesuatu benar-benar berjalan di sini.',
        'Work With Happy membawa pengalaman itu kepada pendiri, eksekutif, dan tim yang bekerja dengan Indonesia — melalui dukungan eksekutif, masuk pasar, dan pelatihan bahasa.',
        'Negara baru memunculkan banyak pertanyaan kecil: harus menghubungi siapa, memakai apa, apa arti diam itu. Anda juga bisa menanyakannya kepada saya.',
      ],
    },
    facts: {
      title: 'Sekilas',
      items: [
        { label: 'Pengalaman', value: '13 tahun di penjualan hotel bintang lima' },
        { label: 'Bahasa', value: 'Indonesia (asli), Inggris (fasih)' },
        { label: 'Berbasis di', value: 'Jakarta, Indonesia' },
        { label: 'Melayani', value: 'Klien di Eropa dan Asia' },
      ],
    },
    values: {
      eyebrow: 'Cara saya bekerja',
      title: 'Tiga janji',
      titleAccent: 'untuk setiap klien.',
      photoAlt: 'Happy tertawa sambil melihat ke atas',
      items: [
        { title: 'Kerahasiaan', text: 'Informasi Anda tetap rahasia. NDA dipersilakan.' },
        { title: 'Kejelasan', text: 'Ruang lingkup, harga, dan laporan yang jelas. Tanpa kejutan.' },
        { title: 'Kepedulian', text: 'Setiap klien diperlakukan seperti tamu terpenting di hotel.' },
      ],
    },
    seo: {
      title: 'Tentang Happy Gultom',
      description:
        'Kenali Happy Gultom, pendiri Work With Happy: kisahnya, cara kerjanya, dan apa yang dapat diharapkan eksekutif internasional darinya di Jakarta.',
    },
  },

  contact: {
    eyebrow: 'Kontak',
    title: 'Mari bicarakan',
    titleAccent: 'rencana Anda di Indonesia.',
    lede: 'Pilih kebutuhan Anda di bawah, atau kirim pesan langsung. Anda akan menerima balasan dalam 24 jam.',
    routesTitle: 'Apa yang bisa saya bantu?',
    routes: [
      { intent: 'discovery', title: 'Dukungan eksekutif', text: 'Email, kalender, vendor, dan kunjungan di Jakarta.' },
      { intent: 'marketEntry', title: 'Masuk ke Indonesia', text: 'Pemetaan, outreach, dan rapat.' },
      { intent: 'language', title: 'Belajar bahasa Indonesia', text: 'Les bahasa bisnis dan etika.' },
      { intent: 'vault', title: 'Sumber daya outreach', text: 'B2B Outreach Template Vault.' },
      { intent: 'contact', title: 'Kemitraan', text: 'Kolaborasi, rujukan, dan ide lainnya.' },
    ],
    direct: 'Kontak langsung',
    whatsapp: 'WhatsApp',
    email: 'Email',
    linkedin: 'LinkedIn',
    hours: 'Senin sampai Jumat, waktu Jakarta (WIB, UTC+7). Sesi bahasa akhir pekan dengan perjanjian.',
    form: {
      title: 'Tulis pesan',
      intro: 'Formulir ini menyiapkan pesan Anda. Anda memilih untuk mengirimnya lewat WhatsApp atau email — tidak ada yang disimpan di situs ini.',
      name: 'Nama Anda',
      company: 'Perusahaan',
      topic: 'Topik',
      message: 'Pesan',
      messagePlaceholder: 'Beberapa kalimat tentang kebutuhan dan jadwal Anda.',
      sendWhatsapp: 'Kirim lewat WhatsApp',
      sendEmail: 'Kirim lewat email',
      required: 'Mohon isi nama dan pesan singkat.',
      from: 'Dari',
    },
    seo: {
      title: 'Hubungi Happy di Jakarta',
      description:
        'Jadwalkan panggilan, panggilan masuk pasar, atau sesi uji coba Bahasa Indonesia. Balasan dalam 24 jam, dari Jakarta.',
    },
  },

  notFound: {
    title: 'Halaman tidak ditemukan.',
    text: 'Tautan mungkin sudah lama atau salah ketik. Halaman berikut mungkin membantu:',
    home: 'Kembali ke beranda',
  },
}
