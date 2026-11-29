(function (global) {
  'use strict';

  var PACKAGES = [
    {
      id: 'pai_all',
      title: 'PAI & BP Lengkap (Kisi-Kisi)',
      subtitle: '10 Indikator PAI Kelas 1 SD',
      icon: '🕌',
      countLabel: '30 Soal',
      accent: '#059669',
      bg: '#d1fae5',
      isAll: true
    },
    {
      id: 'pai_quran',
      title: 'Mengenal Al-Qur\'an',
      subtitle: 'Kitab Suci, Akhlak & Adab',
      icon: '📖',
      countLabel: '12 Soal',
      accent: '#0d9488',
      bg: '#ccfbf1'
    },
    {
      id: 'pai_iman',
      title: 'Rukun Iman',
      subtitle: '6 Rukun Iman & Contoh',
      icon: '🌟',
      countLabel: '9 Soal',
      accent: '#16a34a',
      bg: '#dcfce7'
    },
    {
      id: 'pai_tayyibah',
      title: 'Basmalah & Hamdalah',
      subtitle: 'Kalimat Tayyibah Sehari-hari',
      icon: '🤲',
      countLabel: '9 Soal',
      accent: '#ca8a04',
      bg: '#fef9c3'
    }
  ];

  var QUESTIONS = [
    // ==================== INDIKATOR 1: NAMA KITAB SUCI (1 - 3) ====================
    {
      id: 1,
      topic: 'pai_quran',
      topicBadge: '📖 Kitab Suci Umat Islam',
      questionText: 'Nama kitab suci umat Islam adalah...',
      narration: [{ lang: 'id-ID', text: 'Nama kitab suci umat Islam adalah?' }],
      options: [
        { letter: 'A', text: 'Al-Qur\'an', speech: 'Al-Quran', lang: 'id-ID' },
        { letter: 'B', text: 'Taurat', speech: 'Taurat', lang: 'id-ID' },
        { letter: 'C', text: 'Injil', speech: 'Injil', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Kitab suci umat Islam adalah Al-Qur\'an.'
    },
    {
      id: 2,
      topic: 'pai_quran',
      topicBadge: '📖 Kitab Suci Umat Islam',
      questionText: 'Kitab suci yang menjadi pedoman hidup umat Islam hingga akhir zaman yaitu...',
      narration: [{ lang: 'id-ID', text: 'Kitab suci yang menjadi pedoman hidup umat Islam hingga akhir zaman, yaitu?' }],
      options: [
        { letter: 'A', text: 'Zabur', speech: 'Zabur', lang: 'id-ID' },
        { letter: 'B', text: 'Al-Qur\'an', speech: 'Al-Quran', lang: 'id-ID' },
        { letter: 'C', text: 'Majalah', speech: 'Majalah', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Al-Qur\'an adalah kitab suci sekaligus pedoman hidup umat Islam.'
    },
    {
      id: 3,
      topic: 'pai_quran',
      topicBadge: '📖 Kitab Suci Umat Islam',
      questionText: 'Umat Islam membaca kitab suci setiap hari untuk mendapat pahala. Kitab suci itu bernama...',
      narration: [{ lang: 'id-ID', text: 'Umat Islam membaca kitab suci setiap hari untuk mendapat pahala. Kitab suci itu bernama?' }],
      options: [
        { letter: 'A', text: 'Buku Cerita', speech: 'Buku Cerita', lang: 'id-ID' },
        { letter: 'B', text: 'Kamus', speech: 'Kamus', lang: 'id-ID' },
        { letter: 'C', text: 'Al-Qur\'an', speech: 'Al-Quran', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Membaca Al-Qur\'an merupakan ibadah yang mendatangkan pahala bagi umat Islam.'
    },

    // ==================== INDIKATOR 2: NABI PENERIMA WAHYU AL-QUR'AN (4 - 6) ====================
    {
      id: 4,
      topic: 'pai_quran',
      topicBadge: '🕌 Nabi Penerima Al-Qur\'an',
      questionText: 'Nabi yang menerima wahyu kitab suci Al-Qur\'an dari Allah Swt. adalah...',
      narration: [{ lang: 'id-ID', text: 'Nabi yang menerima wahyu kitab suci Al-Quran dari Allah Subhanahu wa Taala adalah?' }],
      options: [
        { letter: 'A', text: 'Nabi Muhammad saw.', speech: 'Nabi Muhammad sallallahu alaihi wasallam', lang: 'id-ID' },
        { letter: 'B', text: 'Nabi Musa a.s.', speech: 'Nabi Musa alaihissalam', lang: 'id-ID' },
        { letter: 'C', text: 'Nabi Isa a.s.', speech: 'Nabi Isa alaihissalam', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Al-Qur\'an diturunkan kepada Nabi Muhammad saw. melalui Malaikat Jibril.'
    },
    {
      id: 5,
      topic: 'pai_quran',
      topicBadge: '🕌 Nabi Penerima Al-Qur\'an',
      questionText: 'Allah Swt. menurunkan wahyu Al-Qur\'an sebagai mukjizat terbesar kepada...',
      narration: [{ lang: 'id-ID', text: 'Allah Subhanahu wa Taala menurunkan wahyu Al-Quran sebagai mukjizat terbesar kepada?' }],
      options: [
        { letter: 'A', text: 'Nabi Daud a.s.', speech: 'Nabi Daud alaihissalam', lang: 'id-ID' },
        { letter: 'B', text: 'Nabi Muhammad saw.', speech: 'Nabi Muhammad sallallahu alaihi wasallam', lang: 'id-ID' },
        { letter: 'C', text: 'Nabi Ibrahim a.s.', speech: 'Nabi Ibrahim alaihissalam', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Nabi Muhammad saw. menerima wahyu Al-Qur\'an sebagai nabi terakhir.'
    },
    {
      id: 6,
      topic: 'pai_quran',
      topicBadge: '🕌 Nabi Penerima Al-Qur\'an',
      questionText: 'Rasul terakhir yang menerima wahyu Al-Qur\'an di Gua Hira adalah...',
      narration: [{ lang: 'id-ID', text: 'Rasul terakhir yang menerima wahyu Al-Quran di Gua Hira adalah?' }],
      options: [
        { letter: 'A', text: 'Nabi Nuh a.s.', speech: 'Nabi Nuh alaihissalam', lang: 'id-ID' },
        { letter: 'B', text: 'Nabi Yusuf a.s.', speech: 'Nabi Yusuf alaihissalam', lang: 'id-ID' },
        { letter: 'C', text: 'Nabi Muhammad saw.', speech: 'Nabi Muhammad sallallahu alaihi wasallam', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Wahyu pertama Al-Qur\'an diterima oleh Nabi Muhammad saw. di Gua Hira.'
    },

    // ==================== INDIKATOR 3: AJARAN AL-QUR'AN TENTANG AKHLAK (7 - 9) ====================
    {
      id: 7,
      topic: 'pai_quran',
      topicBadge: '💖 Akhlak dalam Al-Qur\'an',
      questionText: 'Al-Qur\'an mengajarkan agar kita selalu bersikap jujur, sopan, dan...',
      narration: [{ lang: 'id-ID', text: 'Al-Quran mengajarkan agar kita selalu bersikap jujur, sopan, dan?' }],
      options: [
        { letter: 'A', text: 'Berbakti kepada orang tua', speech: 'Berbakti kepada orang tua', lang: 'id-ID' },
        { letter: 'B', text: 'Sombong kepada teman', speech: 'Sombong kepada teman', lang: 'id-ID' },
        { letter: 'C', text: 'Suka berbohong', speech: 'Suka berbohong', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Al-Qur\'an mengajarkan akhlak mulia, seperti jujur, sopan, dan berbakti kepada orang tua.'
    },
    {
      id: 8,
      topic: 'pai_quran',
      topicBadge: '💖 Akhlak dalam Al-Qur\'an',
      questionText: 'Sesuai ajaran Al-Qur\'an, jika ada teman yang kesulitan sebaiknya kita...',
      narration: [{ lang: 'id-ID', text: 'Sesuai ajaran Al-Quran, jika ada teman yang kesulitan sebaiknya kita?' }],
      options: [
        { letter: 'A', text: 'Menertawakannya', speech: 'Menertawakannya', lang: 'id-ID' },
        { letter: 'B', text: 'Menolong dengan ikhlas', speech: 'Menolong dengan ikhlas', lang: 'id-ID' },
        { letter: 'C', text: 'Membiarkannya saja', speech: 'Membiarkannya saja', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Al-Qur\'an mengajarkan kita untuk tolong-menolong dalam kebaikan.'
    },
    {
      id: 9,
      topic: 'pai_quran',
      topicBadge: '💖 Akhlak dalam Al-Qur\'an',
      questionText: 'Contoh akhlak terpuji yang diajarkan oleh Al-Qur\'an saat berbicara adalah...',
      narration: [{ lang: 'id-ID', text: 'Contoh akhlak terpuji yang diajarkan oleh Al-Quran saat berbicara adalah?' }],
      options: [
        { letter: 'A', text: 'Berteriak dengan kasar', speech: 'Berteriak dengan kasar', lang: 'id-ID' },
        { letter: 'B', text: 'Mengejek teman', speech: 'Mengejek teman', lang: 'id-ID' },
        { letter: 'C', text: 'Berkata lembut dan sopan', speech: 'Berkata lembut dan sopan', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Al-Qur\'an mengajarkan agar kita selalu berkata baik, lembut, dan sopan kepada siapa saja.'
    },

    // ==================== INDIKATOR 4: CARA MENGHORMATI AL-QUR'AN (10 - 12) ====================
    {
      id: 10,
      topic: 'pai_quran',
      topicBadge: '🙏 Adab Menghormati Al-Qur\'an',
      questionText: 'Sebelum memegang dan membaca mushaf Al-Qur\'an, sebaiknya kita...',
      narration: [{ lang: 'id-ID', text: 'Sebelum memegang dan membaca mushaf Al-Quran, sebaiknya kita?' }],
      options: [
        { letter: 'A', text: 'Berwudu terlebih dahulu', speech: 'Berwudu terlebih dahulu', lang: 'id-ID' },
        { letter: 'B', text: 'Memegang dengan tangan kotor', speech: 'Memegang dengan tangan kotor', lang: 'id-ID' },
        { letter: 'C', text: 'Berlari-lari sambil makan', speech: 'Berlari-lari sambil makan', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Berwudu sebelum menyentuh Al-Qur\'an adalah bentuk penghormatan kita kepada kitab suci.'
    },
    {
      id: 11,
      topic: 'pai_quran',
      topicBadge: '🙏 Adab Menghormati Al-Qur\'an',
      questionText: 'Setelah selesai membaca Al-Qur\'an, tempat yang baik untuk menyimpannya adalah...',
      narration: [{ lang: 'id-ID', text: 'Setelah selesai membaca Al-Quran, tempat yang baik untuk menyimpannya adalah?' }],
      options: [
        { letter: 'A', text: 'Di lantai dekat kaki', speech: 'Di lantai dekat kaki', lang: 'id-ID' },
        { letter: 'B', text: 'Di tempat yang tinggi dan bersih', speech: 'Di tempat yang tinggi dan bersih', lang: 'id-ID' },
        { letter: 'C', text: 'Ditumpuk di bawah mainan', speech: 'Ditumpuk di bawah mainan', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Al-Qur\'an harus disimpan di tempat yang bersih, rapi, dan lebih tinggi sebagai tanda hormat.'
    },
    {
      id: 12,
      topic: 'pai_quran',
      topicBadge: '🙏 Adab Menghormati Al-Qur\'an',
      questionText: 'Saat ada orang sedang membaca Al-Qur\'an di dekat kita, sikap kita sebaiknya...',
      narration: [{ lang: 'id-ID', text: 'Saat ada orang sedang membaca Al-Quran di dekat kita, sikap kita sebaiknya?' }],
      options: [
        { letter: 'A', text: 'Mengobrol dengan keras', speech: 'Mengobrol dengan keras', lang: 'id-ID' },
        { letter: 'B', text: 'Mengganggunya', speech: 'Mengganggunya', lang: 'id-ID' },
        { letter: 'C', text: 'Diam dan mendengarkan dengan tenang', speech: 'Diam dan mendengarkan dengan tenang', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Mendengarkan dengan tenang saat Al-Qur\'an dibacakan adalah adab menghormati Al-Qur\'an.'
    },

    // ==================== INDIKATOR 5: JUMLAH RUKUN IMAN (13 - 15) ====================
    {
      id: 13,
      topic: 'pai_iman',
      topicBadge: '🌟 Jumlah Rukun Iman',
      questionText: 'Jumlah rukun iman yang wajib diyakini oleh umat Islam ada...',
      narration: [{ lang: 'id-ID', text: 'Jumlah rukun iman yang wajib diyakini oleh umat Islam ada berapa?' }],
      options: [
        { letter: 'A', text: '6 perkara', speech: 'Enam perkara', lang: 'id-ID' },
        { letter: 'B', text: '5 perkara', speech: 'Lima perkara', lang: 'id-ID' },
        { letter: 'C', text: '4 perkara', speech: 'Empat perkara', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Rukun iman berjumlah 6 perkara.'
    },
    {
      id: 14,
      topic: 'pai_iman',
      topicBadge: '🌟 Jumlah Rukun Iman',
      questionText: 'Rukun Islam ada 5, sedangkan rukun iman berjumlah...',
      narration: [{ lang: 'id-ID', text: 'Rukun Islam ada lima, sedangkan rukun iman berjumlah?' }],
      options: [
        { letter: 'A', text: '3', speech: 'Tiga', lang: 'id-ID' },
        { letter: 'B', text: '6', speech: 'Enam', lang: 'id-ID' },
        { letter: 'C', text: '10', speech: 'Sepuluh', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Rukun iman ada 6, dimulai dari iman kepada Allah hingga iman kepada qada dan qadar.'
    },
    {
      id: 15,
      topic: 'pai_iman',
      topicBadge: '🌟 Jumlah Rukun Iman',
      questionText: 'Setiap anak muslim harus menghafal dan meyakini semua rukun iman yang berjumlah...',
      narration: [{ lang: 'id-ID', text: 'Setiap anak muslim harus menghafal dan meyakini semua rukun iman yang berjumlah?' }],
      options: [
        { letter: 'A', text: 'Tujuh', speech: 'Tujuh', lang: 'id-ID' },
        { letter: 'B', text: 'Lima', speech: 'Lima', lang: 'id-ID' },
        { letter: 'C', text: 'Enam', speech: 'Enam', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Jumlah rukun iman ada enam.'
    },

    // ==================== INDIKATOR 6: MENGIDENTIFIKASI SALAH SATU RUKUN IMAN (16 - 18) ====================
    {
      id: 16,
      topic: 'pai_iman',
      topicBadge: '✨ Mengenal Rukun Iman',
      questionText: 'Rukun iman yang pertama (ke-1) adalah iman kepada...',
      narration: [{ lang: 'id-ID', text: 'Rukun iman yang pertama adalah iman kepada?' }],
      options: [
        { letter: 'A', text: 'Allah Swt.', speech: 'Allah Subhanahu wa Taala', lang: 'id-ID' },
        { letter: 'B', text: 'Malaikat', speech: 'Malaikat', lang: 'id-ID' },
        { letter: 'C', text: 'Hari Kiamat', speech: 'Hari Kiamat', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Rukun iman yang pertama adalah percaya dan yakin kepada Allah Swt.'
    },
    {
      id: 17,
      topic: 'pai_iman',
      topicBadge: '✨ Mengenal Rukun Iman',
      questionText: 'Salah satu dari 6 rukun iman adalah percaya kepada malaikat-malaikat Allah. Itu rukun iman ke...',
      narration: [{ lang: 'id-ID', text: 'Salah satu dari enam rukun iman adalah percaya kepada malaikat-malaikat Allah. Itu rukun iman ke berapa?' }],
      options: [
        { letter: 'A', text: 'Ke-1', speech: 'Kesatu', lang: 'id-ID' },
        { letter: 'B', text: 'Ke-2', speech: 'Kedua', lang: 'id-ID' },
        { letter: 'C', text: 'Ke-5', speech: 'Kelima', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Iman kepada malaikat Allah adalah rukun iman yang kedua.'
    },
    {
      id: 18,
      topic: 'pai_iman',
      topicBadge: '✨ Mengenal Rukun Iman',
      questionText: 'Berikut ini yang termasuk salah satu rukun iman adalah...',
      narration: [{ lang: 'id-ID', text: 'Berikut ini yang termasuk salah satu rukun iman adalah?' }],
      options: [
        { letter: 'A', text: 'Membayar zakat fitrah', speech: 'Membayar zakat fitrah', lang: 'id-ID' },
        { letter: 'B', text: 'Puasa di bulan Ramadan', speech: 'Puasa di bulan Ramadan', lang: 'id-ID' },
        { letter: 'C', text: 'Iman kepada kitab-kitab Allah', speech: 'Iman kepada kitab-kitab Allah', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Iman kepada kitab-kitab Allah adalah rukun iman ke-3, sedangkan zakat dan puasa adalah rukun Islam.'
    },

    // ==================== INDIKATOR 7: BUKAN TERMASUK RUKUN IMAN (19 - 21) ====================
    {
      id: 19,
      topic: 'pai_iman',
      topicBadge: '🔍 Membedakan Rukun Iman',
      questionText: 'Manakah di bawah ini yang BUKAN termasuk rukun iman?',
      narration: [{ lang: 'id-ID', text: 'Manakah di bawah ini yang bukan termasuk rukun iman?' }],
      options: [
        { letter: 'A', text: 'Menunaikan salat lima waktu', speech: 'Menunaikan salat lima waktu', lang: 'id-ID' },
        { letter: 'B', text: 'Iman kepada malaikat Allah', speech: 'Iman kepada malaikat Allah', lang: 'id-ID' },
        { letter: 'C', text: 'Iman kepada rasul-rasul Allah', speech: 'Iman kepada rasul-rasul Allah', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Salat lima waktu termasuk rukun Islam, bukan rukun iman.'
    },
    {
      id: 20,
      topic: 'pai_iman',
      topicBadge: '🔍 Membedakan Rukun Iman',
      questionText: 'Perhatikan daftar berikut! Hal yang BUKAN rukun iman adalah...',
      narration: [{ lang: 'id-ID', text: 'Perhatikan daftar berikut. Hal yang bukan rukun iman adalah?' }],
      options: [
        { letter: 'A', text: 'Iman kepada Hari Akhir', speech: 'Iman kepada Hari Akhir', lang: 'id-ID' },
        { letter: 'B', text: 'Pergi haji ke Makkah', speech: 'Pergi haji ke Makkah', lang: 'id-ID' },
        { letter: 'C', text: 'Iman kepada qada dan qadar', speech: 'Iman kepada qada dan qadar', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Pergi haji ke Makkah adalah rukun Islam ke-5, bukan rukun iman.'
    },
    {
      id: 21,
      topic: 'pai_iman',
      topicBadge: '🔍 Membedakan Rukun Iman',
      questionText: 'Di antara pilihan ini, yang BUKAN merupakan bagian dari 6 rukun iman yaitu...',
      narration: [{ lang: 'id-ID', text: 'Di antara pilihan ini, yang bukan merupakan bagian dari enam rukun iman yaitu?' }],
      options: [
        { letter: 'A', text: 'Iman kepada Allah Swt.', speech: 'Iman kepada Allah', lang: 'id-ID' },
        { letter: 'B', text: 'Iman kepada kitab Allah', speech: 'Iman kepada kitab Allah', lang: 'id-ID' },
        { letter: 'C', text: 'Iman kepada benda pusaka', speech: 'Iman kepada benda pusaka', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Umat Islam hanya beriman kepada Allah Swt., bukan kepada benda pusaka.'
    },

    // ==================== INDIKATOR 8: BACAAN SAAT MEMULAI SESUATU (22 - 24) ====================
    {
      id: 22,
      topic: 'pai_tayyibah',
      topicBadge: '🤲 Memulai Pekerjaan Baik',
      questionText: 'Saat akan memulai belajar atau makan, kita dianjurkan membaca...',
      narration: [{ lang: 'id-ID', text: 'Saat akan memulai belajar atau makan, kita dianjurkan membaca?' }],
      options: [
        { letter: 'A', text: 'Bismillahirrahmanirrahim', speech: 'Bismillahirrahmanirrahim', lang: 'id-ID' },
        { letter: 'B', text: 'Alhamdulillahi rabbil \'alamin', speech: 'Alhamdulillahi rabbil alamin', lang: 'id-ID' },
        { letter: 'C', text: 'Astaghfirullahal \'azim', speech: 'Astaghfirullahal azim', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Setiap memulai pekerjaan yang baik, kita membaca Bismillahirrahmanirrahim.'
    },
    {
      id: 23,
      topic: 'pai_tayyibah',
      topicBadge: '🤲 Memulai Pekerjaan Baik',
      questionText: 'Agar kegiatan kita diberkahi Allah Swt., sebelum memulai sesuatu kita mengucapkan...',
      narration: [{ lang: 'id-ID', text: 'Agar kegiatan kita diberkahi Allah Subhanahu wa Taala, sebelum memulai sesuatu kita mengucapkan?' }],
      options: [
        { letter: 'A', text: 'Alhamdulillah', speech: 'Alhamdulillah', lang: 'id-ID' },
        { letter: 'B', text: 'Bismillahirrahmanirrahim', speech: 'Bismillahirrahmanirrahim', lang: 'id-ID' },
        { letter: 'C', text: 'Subhanallah', speech: 'Subhanallah', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Membaca Bismillahirrahmanirrahim sebelum memulai kegiatan membuat pekerjaan mendapat berkah dari Allah Swt.'
    },
    {
      id: 24,
      topic: 'pai_tayyibah',
      topicBadge: '🤲 Memulai Pekerjaan Baik',
      questionText: 'Pagi hari Alvin hendak memakai sepatu untuk berangkat sekolah. Ia memulainya dengan membaca...',
      narration: [{ lang: 'id-ID', text: 'Pagi hari Alvin hendak memakai sepatu untuk berangkat sekolah. Ia memulainya dengan membaca?' }],
      options: [
        { letter: 'A', text: 'Allahu Akbar', speech: 'Allahu Akbar', lang: 'id-ID' },
        { letter: 'B', text: 'Alhamdulillah', speech: 'Alhamdulillah', lang: 'id-ID' },
        { letter: 'C', text: 'Bismillahirrahmanirrahim', speech: 'Bismillahirrahmanirrahim', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Memulai aktivitas baik seperti memakai sepatu atau belajar diawali dengan Bismillahirrahmanirrahim.'
    },

    // ==================== INDIKATOR 9: ISTILAH LAFAL BISMILLAHIRRAHMANIRRAHIM (25 - 27) ====================
    {
      id: 25,
      topic: 'pai_tayyibah',
      topicBadge: '📿 Mengenal Istilah Basmalah',
      questionText: 'Lafal "Bismillahirrahmanirrahim" disebut dengan bacaan...',
      narration: [{ lang: 'id-ID', text: 'Lafal Bismillahirrahmanirrahim disebut dengan bacaan apa?' }],
      options: [
        { letter: 'A', text: 'Basmalah', speech: 'Basmalah', lang: 'id-ID' },
        { letter: 'B', text: 'Hamdalah', speech: 'Hamdalah', lang: 'id-ID' },
        { letter: 'C', text: 'Takbir', speech: 'Takbir', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Basmalah adalah nama istilah untuk lafal Bismillahirrahmanirrahim.'
    },
    {
      id: 26,
      topic: 'pai_tayyibah',
      topicBadge: '📿 Mengenal Istilah Basmalah',
      questionText: 'Bacaan yang berbunyi "Bismillahirrahmanirrahim" memiliki nama istilah yaitu...',
      narration: [{ lang: 'id-ID', text: 'Bacaan yang berbunyi Bismillahirrahmanirrahim memiliki nama istilah, yaitu?' }],
      options: [
        { letter: 'A', text: 'Tasbih', speech: 'Tasbih', lang: 'id-ID' },
        { letter: 'B', text: 'Basmalah', speech: 'Basmalah', lang: 'id-ID' },
        { letter: 'C', text: 'Tahlil', speech: 'Tahlil', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Lafal Bismillahirrahmanirrahim disebut Basmalah.'
    },
    {
      id: 27,
      topic: 'pai_tayyibah',
      topicBadge: '📿 Mengenal Istilah Basmalah',
      questionText: 'Ibu guru meminta anak-anak membaca Basmalah sebelum ulangan. Lafal yang dibaca adalah...',
      narration: [{ lang: 'id-ID', text: 'Ibu guru meminta anak-anak membaca Basmalah sebelum ulangan. Lafal yang dibaca adalah?' }],
      options: [
        { letter: 'A', text: 'Alhamdulillah', speech: 'Alhamdulillah', lang: 'id-ID' },
        { letter: 'B', text: 'Subhanallah', speech: 'Subhanallah', lang: 'id-ID' },
        { letter: 'C', text: 'Bismillahirrahmanirrahim', speech: 'Bismillahirrahmanirrahim', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Basmalah berbunyi Bismillahirrahmanirrahim, artinya Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang.'
    },

    // ==================== INDIKATOR 10: ARTI LAFAL ALHAMDULILLAH (28 - 30) ====================
    {
      id: 28,
      topic: 'pai_tayyibah',
      topicBadge: '✨ Arti Lafal Alhamdulillah',
      questionText: 'Arti dari lafal "Alhamdulillah" adalah...',
      narration: [{ lang: 'id-ID', text: 'Arti dari lafal Alhamdulillah adalah?' }],
      options: [
        { letter: 'A', text: 'Segala puji bagi Allah', speech: 'Segala puji bagi Allah', lang: 'id-ID' },
        { letter: 'B', text: 'Allah Maha Besar', speech: 'Allah Maha Besar', lang: 'id-ID' },
        { letter: 'C', text: 'Maha Suci Allah', speech: 'Maha Suci Allah', lang: 'id-ID' }
      ],
      answerIndex: 0,
      explanation: 'Alhamdulillah (Hamdalah) artinya Segala puji bagi Allah.'
    },
    {
      id: 29,
      topic: 'pai_tayyibah',
      topicBadge: '✨ Arti Lafal Alhamdulillah',
      questionText: 'Setelah selesai makan atau mendapat nilai bagus, kita mengucap "Alhamdulillah" yang artinya...',
      narration: [{ lang: 'id-ID', text: 'Setelah selesai makan atau mendapat nilai bagus, kita mengucap Alhamdulillah yang artinya?' }],
      options: [
        { letter: 'A', text: 'Aku berlindung kepada Allah', speech: 'Aku berlindung kepada Allah', lang: 'id-ID' },
        { letter: 'B', text: 'Segala puji bagi Allah', speech: 'Segala puji bagi Allah', lang: 'id-ID' },
        { letter: 'C', text: 'Dengan nama Allah', speech: 'Dengan nama Allah', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Kita mengucapkan Alhamdulillah sebagai tanda syukur kepada Allah karena artinya Segala puji bagi Allah.'
    },
    {
      id: 30,
      topic: 'pai_tayyibah',
      topicBadge: '✨ Arti Lafal Alhamdulillah',
      questionText: 'Kalimat syukur "Segala puji bagi Allah" adalah arti dari bacaan...',
      narration: [{ lang: 'id-ID', text: 'Kalimat syukur Segala puji bagi Allah adalah arti dari bacaan apa?' }],
      options: [
        { letter: 'A', text: 'Bismillahirrahmanirrahim', speech: 'Bismillahirrahmanirrahim', lang: 'id-ID' },
        { letter: 'B', text: 'Allahu Akbar', speech: 'Allahu Akbar', lang: 'id-ID' },
        { letter: 'C', text: 'Alhamdulillah', speech: 'Alhamdulillah', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Alhamdulillah artinya Segala puji bagi Allah.'
    }
  ];

  global.QUIZ_DATA = {
    PACKAGES: PACKAGES,
    QUESTIONS: QUESTIONS
  };
})(window);
