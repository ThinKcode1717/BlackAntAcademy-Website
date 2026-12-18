export type Locale = "id" | "en";

export const translations: Record<Locale, Record<string, string>> = {
  id: {
    // Navigation
    "nav.home": "Beranda",
    "nav.about": "Tentang Kami",
    "nav.programs": "Program",
    "nav.coaches": "Pelatih",
    "nav.schedule": "Jadwal",
    "nav.membership": "Membership",
    "nav.champions": "Champions",
    "nav.gallery": "Galeri",
    "nav.blog": "Blog",
    "nav.trial": "Trial Class",
    "nav.contact": "Kontak",

    // Common Actions
    "action.learnMore": "Lihat Program",
    "action.tryFree": "Daftar Trial Class",
    "action.tryFreeShort": "Coba Kelas",
    "action.registerNow": "Daftar Sekarang",
    "action.register": "Daftar",
    "action.viewAll": "Lihat Semua",
    "action.submit": "Kirim Pendaftaran",
    "action.sending": "Mengirim...",
    "action.success": "Berhasil Terkirim!",
    "action.backToHome": "Kembali ke Beranda",
    "action.viewDetails": "Lihat Detail",
    "action.consultWA": "Konsultasi via WA",
    "action.viewSchedule": "Lihat Jadwal",
    "action.chatAdmin": "Chat Admin",

    // Hero Section
    "hero.title": "Disiplin Membentuk Petarung Sejati.",
    "hero.subtitle":
      "Akademi beladiri & kebugaran premium di Sidoarjo. Latihan Muay Thai, MMA, Boxing, BJJ, dan Wushu Sanda dipandu langsung oleh pelatih berpengalaman.",
    "hero.tagline": "KECIL BUKAN BERARTI LEMAH.",

    // Goal / Intent
    "goal.title": "Tentukan Target Latihanmu",
    "goal.subtitle":
      "Pilih tujuan utama, kami rekomendasikan program yang paling cocok untukmu.",
    "goal.option.fitness": "Kebugaran & Stamina",
    "goal.option.selfDefense": "Beladiri Praktis",
    "goal.option.competition": "Kompetisi & Sparring",
    "goal.option.confidence": "Percaya Diri & Mental",
    "goal.recommendation": "Rekomendasi untukmu",
    "goal.recommendation.fitness":
      "Fokus pada conditioning, teknik dasar, dan konsistensi latihan.",
    "goal.recommendation.selfDefense":
      "Pelajari teknik efektif yang bisa dipakai dengan aman dan bertahap.",
    "goal.recommendation.competition":
      "Latihan teknis dan sparring terarah bersama pelatih berpengalaman.",
    "goal.recommendation.confidence":
      "Bangun mental, disiplin, dan kebiasaan latihan dalam komunitas suportif.",

    // Stats Section
    "stats.programs": "Program Pilihan",
    "stats.coaches": "Pelatih Berpengalaman",
    "stats.experience": "Tahun Pengalaman",
    "stats.members": "Member Aktif",

    // Problem vs Solution Section
    "problem.title": "Mengapa Banyak Orang Gagal di Gym Biasa?",
    "problem.subtitle":
      "Kebanyakan tempat latihan terasa dingin, membosankan, atau mengintimidasi pemula. Di Black Ant Academy, kami berbeda.",
    "problem.item1.title": "Latihan Monoton & Tanpa Arahan",
    "problem.item1.desc":
      "Gym biasa membiarkan Anda berlatih sendiri tanpa target yang jelas.",
    "problem.item2.title": "Suasana Mengintimidasi",
    "problem.item2.desc":
      "Sulit bagi pemula untuk merasa nyaman di antara orang-orang yang sudah mahir.",
    "problem.item3.title": "Jadwal & Program yang Kaku",
    "problem.item3.desc":
      "Tidak adanya bimbingan teknik membuat Anda mudah cedera.",

    "solution.title": "Solusi di Koloni Black Ant Academy",
    "solution.item1.title": "Bimbingan Setiap Sesi",
    "solution.item1.desc":
      "Semua kelas dipandu langsung oleh pelatih berpengalaman secara interaktif.",
    "solution.item2.title": "Komunitas Suportif (Koloni)",
    "solution.item2.desc":
      "Kami berlatih bersama layaknya koloni semut, saling menyemangati dan mendukung.",
    "solution.item3.title": "Aman & Bertahap untuk Pemula",
    "solution.item3.desc":
      "Teknik diajarkan dari nol, mengutamakan keselamatan dan efektivitas gerak.",

    // Program Overview
    "programs.title": "PROGRAM KAMI",
    "programs.subtitle":
      "Pilih disiplin yang sesuai dengan target fisik, mental, dan pertahanan diri Anda.",
    "programs.category.striking": "Striking (Serangan)",
    "programs.category.grappling": "Grappling (Kuncian)",
    "programs.category.fitness": "Fitness & Conditioning",
    "programs.levels": "Level Tersedia",
    "programs.viewProgram": "Eksplorasi Kelas",

    // Coaches Overview
    "coaches.title": "TIM PELATIH KAMI",
    "coaches.subtitle":
      "Berlatihlah langsung di bawah bimbingan praktisi beladiri berpengalaman.",
    "coaches.experience": "Tahun Pengalaman",
    "coaches.certifications": "Sertifikasi & Prestasi",
    "coaches.viewProfile": "Lihat Profil Lengkap",

    // Schedule Overview
    "schedule.title": "JADWAL KELAS MINGGUAN",
    "schedule.subtitle":
      "Sesuaikan waktu latihan Anda dengan jadwal kelas grup harian kami.",
    "schedule.filterProgram": "Filter Program",
    "schedule.filterDay": "Filter Hari",
    "schedule.all": "Semua",
    "schedule.notAvailable": "Tidak ada kelas pada kombinasi filter ini.",
    "schedule.waConfirm":
      "Jadwal berubah? Konfirmasikan jadwal terbaru langsung via WhatsApp",

    // Days
    "day.senin": "Senin",
    "day.selasa": "Selasa",
    "day.rabu": "Rabu",
    "day.kamis": "Kamis",
    "day.jumat": "Jumat",
    "day.sabtu": "Sabtu",
    "day.minggu": "Minggu",

    // Membership & Pricing
    "membership.title": "PAKET MEMBERSHIP",
    "membership.subtitle":
      "Investasi kesehatan dan kemampuan beladiri Anda dengan pilihan paket transparan.",
    "membership.popular": "Paling Populer",
    "membership.includes": "Sudah termasuk:",
    "membership.faq": "Pertanyaan yang Sering Diajukan",
    "membership.faqSubtitle":
      "Temukan jawaban cepat seputar membership, pembayaran, dan kebijakan latihan di akademi kami.",

    // Gallery
    "gallery.title": "DOKUMENTASI KOLONI",
    "gallery.subtitle":
      "Lihat keseruan latihan harian, sesi sparring, kelas anak-anak, dan suasana di Black Ant Academy.",
    "gallery.followIg":
      "Ikuti kami di Instagram @blackant.academy untuk update harian",
    "gallery.filter.all": "Semua Foto",
    "gallery.filter.training": "Latihan",
    "gallery.filter.event": "Event & Sparring",
    "gallery.filter.facility": "Fasilitas",

    // Blog
    "blog.title": "ARTIKEL & INSIGHT",
    "blog.subtitle":
      "Edukasi, tips kebugaran, dan informasi terkini langsung dari tim pelatih Black Ant Academy.",
    "blog.published": "Dipublikasikan pada",
    "blog.author": "Oleh",
    "blog.readMore": "Baca Selengkapnya",
    "blog.related": "Artikel Terkait",

    // Trial Form & Conversion
    "trial.title": "DAFTAR TRIAL CLASS",
    "trial.subtitle":
      "Coba kelas bersama pelatih kami. Isi formulir di bawah ini dan admin kami akan segera mengonfirmasi jadwal Anda melalui WhatsApp.",
    "trial.form.name": "Nama Lengkap",
    "trial.form.phone": "Nomor WhatsApp (Aktif)",
    "trial.form.program": "Program yang Diminati",
    "trial.form.schedule": "Preferensi Hari & Jam Latihan",
    "trial.form.notes": "Catatan Tambahan / Kondisi Fisik (Opsional)",
    "trial.form.placeholder.name": "Masukkan nama lengkap Anda",
    "trial.form.placeholder.phone": "Contoh: 081234567890",
    "trial.form.placeholder.program": "Pilih program latihan",
    "trial.form.placeholder.schedule": "Contoh: Senin Jam 18:00",
    "trial.form.placeholder.notes":
      "Beritahu kami jika Anda memiliki cedera lama atau kondisi medis tertentu",
    "trial.trust": "Mengapa Berlatih Bersama Kami?",
    "trial.trust1": "Dipandu pelatih berpengalaman di setiap kelas",
    "trial.trust2": "Komunitas Ramah & Bebas Intimidasi",
    "trial.trust3": "Fasilitas Matras & Sanitasi Berkualitas Tinggi",
    "trial.successMsg":
      "Pendaftaran berhasil! Klik tombol di bawah ini untuk mengirim data langsung ke WhatsApp Admin kami.",
    "trial.successBtn": "Kirim ke WhatsApp Admin",

    // Contact
    "contact.title": "HUBUNGI KAMI",
    "contact.subtitle":
      "Ada pertanyaan atau ingin berkunjung langsung? Tim kami siap menyambut Anda hangat di akademi.",
    "contact.info": "Informasi Kontak",
    "contact.address": "Alamat",
    "contact.hours": "Jam Operasional",
    "contact.hoursDetail":
      "Setiap hari mengikuti jadwal kelas: 09:00–10:30 dan 16:00–21:00",
    "contact.sendMessage": "Kirim Pesan Cepat",
    "contact.form.message": "Isi Pesan",
    "contact.form.placeholder.message":
      "Tuliskan pertanyaan atau pesan Anda di sini",
    "contact.googleMaps": "Buka di Google Maps",

    // Footer / Common
    "footer.rights": "Hak cipta dilindungi.",
    "footer.followUs": "Ikuti Kami",
    "footer.quickLinks": "Tautan Cepat",
    "footer.location": "Lokasi",

    // Additional home & global translations
    "home.disciplines": "Disiplin",
    "home.investment": "Investasi",
    "home.successStories": "Kisah Sukses",
    "home.whatColonySays": "APA KATA KOLONI",
    "home.insights": "Wawasan & Tips",
    "home.readOurBlog": "BACA BLOG KAMI",
    "home.startToday": "Mulai Hari Ini",
    "home.ctaTitle": "Bentuk Versi Terbaik Dirimu di Koloni",
    "home.ctaDesc":
      "Ambil langkah pertama menuju kekuatan mental, kemampuan beladiri, dan fisik prima. Mulai berlatih dengan aman bersama pelatih kami.",
    "home.claimPass": "Jadwalkan Trial Class",
    "home.commercialGym": "Gym Komersial Biasa",
    "home.viewAllFaqs": "Lihat Semua Kebijakan & FAQ Membership",
    "about.behindColony": "DI BALIK KOLONI",
    "about.ourJourney": "Perjalanan Kami",
    "about.headline": "Kecil Bukan Berarti Lemah",
    "about.ourCreed": "Kredo Kami",
    "about.corePhilosophy": "FILOSOFI UTAMA",
    "about.leadership": "Kepemimpinan",
    "about.meetFounders": "TEMUI PARA PENDIRI",
    "about.followInstagram": "Ikuti di Instagram",
    "about.readyMeet": "Siap Bertemu Koloni Secara Langsung?",
    "about.readyMeetDesc":
      "Rasakan komunitas suportif kami dan latihan berbasis teknis secara langsung. Jadwalkan trial class Anda hari ini!",
    "programs.trainingDisciplines": "DISIPLIN LATIHAN",
    "programs.notSureTitle": "Belum Yakin Disiplin Mana yang Cocok?",
    "programs.notSureDesc":
      "Datang dan konsultasikan langsung dengan pelatih kami di gym Sidoarjo. Coba kelas trial di disiplin mana pun dan temukan ritme Anda terlebih dahulu!",
    "program.classBenefits": "Manfaat Kelas",
    "program.bookTrial": "Daftar Trial Class",
    "program.checkSchedule": "Cek Jadwal Kelas",
    "program.certifiedInstructors": "Pelatih Berpengalaman",
    "program.meetCoachesFor": "TEMUI PELATIH UNTUK",
    "program.coachesDesc":
      "Pelatih-pelatih ini adalah praktisi berpengalaman yang memandu kebugaran dan perkembangan teknik kamu dengan aman.",
    "program.matsAtmosphere": "ATMOSFER MATRAS & SPARRED",
    "program.notFound": "Program Tidak Ditemukan",
    "program.notFoundDesc":
      "Program beladiri yang Anda cari mungkin telah diubah namanya atau dipindahkan.",
    "program.backToPrograms": "Kembali ke Program",
    "membership.readyTake": "Siap untuk Mulai?",
    "membership.readyTakeDesc":
      "Rasakan langsung komunitas dan latihan teknis kami lewat trial class. Tanpa komitmen, cukup datang, belajar, berkeringat, dan jadi bagian dari koloni.",

    // Champions
    "champions.eyebrow": "Champions",
    "champions.title": "Dari latihan, sampai podium.",
    "champions.subtitle": "Di balik tiap medali ada cerita: rajin datang latihan, capek, belajar, lalu berani tampil. Ini sebagian atlet Black Ant yang sudah bertanding dan pulang membawa hasil.",
    "champions.pageEyebrow": "Black Ant Champions",
    "champions.pageTitle": "Champions Black Ant Academy",
    "champions.pageSubtitle": "Halaman ini untuk atlet Black Ant yang sudah bertanding. Bukan cuma soal menang, tapi soal prosesnya: disiplin, berani, dan terus belajar.",
    "champions.totalMedals": "Total Medali",
    "champions.gold": "Emas",
    "champions.silver": "Perak",
    "champions.bronze": "Perunggu",
    "champions.athletesCompeted": "Atlet yang Bertanding",
    "champions.viewAll": "Lihat Semua Champions",
    "champions.trainWithUs": "Ikut Latihan",
    "champions.viewCard": "Lihat Kartu",
    "champions.filterAll": "Semua",
    "champions.filterYear": "Tahun",
    "champions.empty": "Belum ada champion untuk filter ini.",
    "champions.privacyNote": "Profil ini hanya menampilkan data publik: nama panggilan, program, event, medali, dan tahun.",
    "champions.cardLabel": "Champion Card",
    "champions.cardSeries": "Champion Series 2026",
    "champions.flipHint": "Klik untuk balik (ketuk di HP)",
    "champions.close": "Tutup",
    "champions.front.program": "Program",
    "champions.front.result": "Hasil",
    "champions.front.event": "Event",
    "champions.front.division": "Kelas/Divisi",
    "champions.front.year": "Tahun",
    "champions.front.tier": "Tier",
    "champions.back.profile": "Profil Atlet",
    "champions.back.program": "Program",
    "champions.back.achievement": "Prestasi / Turnamen",
    "champions.back.story": "Cerita",
    "champions.back.official": "Official Black Ant Athlete",
    "champions.ctaTitle": "Mau mulai latihan juga?",
    "champions.ctaDesc": "Datang dulu, coba kelasnya, dan latihan bareng. Coach akan bantu arahkan dari dasar.",
    "champions.dummyNote": "Contoh tampilan dengan data dummy. Data asli akan ditampilkan setelah konfirmasi dan izin.",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.programs": "Programs",
    "nav.coaches": "Coaches",
    "nav.schedule": "Schedule",
    "nav.membership": "Membership",
    "nav.champions": "Champions",
    "nav.gallery": "Gallery",
    "nav.blog": "Blog",
    "nav.trial": "Trial Class",
    "nav.contact": "Contact",

    // Common Actions
    "action.learnMore": "View Programs",
    "action.tryFree": "Book a Trial Class",
    "action.tryFreeShort": "Try a Class",
    "action.registerNow": "Register Now",
    "action.register": "Join",
    "action.viewAll": "View All",
    "action.submit": "Submit Registration",
    "action.sending": "Sending...",
    "action.success": "Sent Successfully!",
    "action.backToHome": "Back to Home",
    "action.viewDetails": "View Details",
    "action.consultWA": "Consult via WhatsApp",
    "action.viewSchedule": "View Schedule",
    "action.chatAdmin": "Chat Admin",

    // Hero Section
    "hero.title": "Discipline Forges True Fighters.",
    "hero.subtitle":
      "Premium martial arts & fitness academy in Sidoarjo. Train Muay Thai, MMA, Boxing, BJJ, and Wushu Sanda guided by experienced coaches.",
    "hero.tagline": "SMALL BUT STRONG.",

    // Goal / Intent
    "goal.title": "Choose Your Training Goal",
    "goal.subtitle":
      "Pick your main goal and we'll recommend the best program for you.",
    "goal.option.fitness": "Fitness & Conditioning",
    "goal.option.selfDefense": "Practical Self-Defense",
    "goal.option.competition": "Competition & Sparring",
    "goal.option.confidence": "Confidence & Mindset",
    "goal.recommendation": "Recommended for you",
    "goal.recommendation.fitness":
      "Focus on conditioning, fundamentals, and consistent training.",
    "goal.recommendation.selfDefense":
      "Learn effective techniques you can apply safely and progressively.",
    "goal.recommendation.competition":
      "Build technical skills and sparring experience with seasoned coaches.",
    "goal.recommendation.confidence":
      "Build mindset, discipline, and training habits in a supportive community.",

    // Stats Section
    "stats.programs": "Select Programs",
    "stats.coaches": "Experienced Coaches",
    "stats.experience": "Years of Experience",
    "stats.members": "Active Members",

    // Problem vs Solution Section
    "problem.title": "Why Do People Fail at Commercial Gyms?",
    "problem.subtitle":
      "Most training environments feel cold, boring, or intimidating for beginners. At Black Ant Academy, we are different.",
    "problem.item1.title": "Monotonous & Unguided Workouts",
    "problem.item1.desc":
      "Standard gyms leave you training on your own with no clear roadmap.",
    "problem.item2.title": "Intimidating Atmosphere",
    "problem.item2.desc":
      "It's hard for beginners to feel comfortable around expert lifters or fighters.",
    "problem.item3.title": "Rigid Classes & No Form Coaching",
    "problem.item3.desc":
      "Lack of technical supervision leads to early injuries and quick burnout.",

    "solution.title": "The Solution in the Black Ant Colony",
    "solution.item1.title": "Guided Every Session",
    "solution.item1.desc":
      "All group classes are led interactively by experienced coaches.",
    "solution.item2.title": "Supportive Community (Colony)",
    "solution.item2.desc":
      "We train together as a colony of ants, motivating and supporting each other.",
    "solution.item3.title": "Safe & Step-by-Step",
    "solution.item3.desc":
      "Techniques are taught from scratch, prioritizing safety and movement efficiency.",

    // Program Overview
    "programs.title": "OUR PROGRAMS",
    "programs.subtitle":
      "Select the perfect discipline aligned with your physical, mental, and self-defense goals.",
    "programs.category.striking": "Striking (Strikes)",
    "programs.category.grappling": "Grappling (Submissions)",
    "programs.category.fitness": "Fitness & Conditioning",
    "programs.levels": "Levels Available",
    "programs.viewProgram": "Explore Classes",

    // Coaches Overview
    "coaches.title": "OUR COACHING TEAM",
    "coaches.subtitle":
      "Train directly under the guidance of highly experienced combat practitioners.",
    "coaches.experience": "Years of Experience",
    "coaches.certifications": "Certifications & Achievements",
    "coaches.viewProfile": "View Full Profile",

    // Schedule Overview
    "schedule.title": "WEEKLY CLASS SCHEDULE",
    "schedule.subtitle":
      "Align your training sessions with our daily group class schedules.",
    "schedule.filterProgram": "Filter Program",
    "schedule.filterDay": "Filter Day",
    "schedule.all": "All",
    "schedule.notAvailable": "No classes available for this filter combination.",
    "schedule.waConfirm":
      "Schedule changed? Confirm the latest schedules directly via WhatsApp",

    // Days
    "day.senin": "Monday",
    "day.selasa": "Tuesday",
    "day.rabu": "Wednesday",
    "day.kamis": "Thursday",
    "day.jumat": "Friday",
    "day.sabtu": "Saturday",
    "day.minggu": "Sunday",

    // Membership & Pricing
    "membership.title": "MEMBERSHIP PLANS",
    "membership.subtitle":
      "Invest in your health and self-defense with our clear, transparent membership pricing plans.",
    "membership.popular": "Most Popular",
    "membership.includes": "Includes:",
    "membership.faq": "Frequently Asked Questions",
    "membership.faqSubtitle":
      "Find fast answers regarding memberships, payments, and training policies at our academy.",

    // Gallery
    "gallery.title": "COLONY GALLERY",
    "gallery.subtitle":
      "Witness the excitement of daily workouts, sparring sessions, kids classes, and our gym atmosphere.",
    "gallery.followIg":
      "Follow us on Instagram @blackant.academy for daily stories",
    "gallery.filter.all": "All Photos",
    "gallery.filter.training": "Training",
    "gallery.filter.event": "Events & Sparring",
    "gallery.filter.facility": "Facility",

    // Blog
    "blog.title": "ARTICLES & INSIGHTS",
    "blog.subtitle":
      "Education, fitness tips, and the latest updates directly from Black Ant Academy's coaching team.",
    "blog.published": "Published on",
    "blog.author": "By",
    "blog.readMore": "Read Full Article",
    "blog.related": "Related Articles",

    // Trial Form & Conversion
    "trial.title": "REGISTER FOR A TRIAL CLASS",
    "trial.subtitle":
      "Try a class with our coaches. Complete the form below and our team will confirm your schedule via WhatsApp.",
    "trial.form.name": "Full Name",
    "trial.form.phone": "WhatsApp Number (Active)",
    "trial.form.program": "Program of Interest",
    "trial.form.schedule": "Day & Time Preference",
    "trial.form.notes": "Additional Notes / Physical Conditions (Optional)",
    "trial.form.placeholder.name": "Enter your full name",
    "trial.form.placeholder.phone": "Example: 081234567890",
    "trial.form.placeholder.program": "Choose a training program",
    "trial.form.placeholder.schedule": "Example: Monday at 18:00",
    "trial.form.placeholder.notes":
      "Let us know if you have any pre-existing injuries or medical conditions",
    "trial.trust": "Why Train with Us?",
    "trial.trust1": "Guided by experienced coaches in every class",
    "trial.trust2": "Welcoming, Non-Intimidating Community",
    "trial.trust3": "High-Quality Mats & Sanitized Equipment",
    "trial.successMsg":
      "Registration successful! Click the button below to send your details directly to our WhatsApp Admin.",
    "trial.successBtn": "Send to WhatsApp Admin",

    // Contact
    "contact.title": "CONTACT US",
    "contact.subtitle":
      "Have questions or want to visit? Our team is ready to welcome you warmly at our academy.",
    "contact.info": "Contact Information",
    "contact.address": "Address",
    "contact.hours": "Operational Hours",
    "contact.hoursDetail":
      "Daily following the class schedule: 09:00–10:30 and 16:00–21:00",
    "contact.sendMessage": "Send Quick Message",
    "contact.form.message": "Message Content",
    "contact.form.placeholder.message": "Type your question or message here",
    "contact.googleMaps": "Open in Google Maps",

    // Footer / Common
    "footer.rights": "All rights reserved.",
    "footer.followUs": "Follow Us",
    "footer.quickLinks": "Quick Links",
    "footer.location": "Location",

    // Additional home & global translations
    "home.disciplines": "Disciplines",
    "home.investment": "Investment",
    "home.successStories": "Success Stories",
    "home.whatColonySays": "WHAT THE COLONY SAYS",
    "home.insights": "Insights",
    "home.readOurBlog": "READ OUR BLOG",
    "home.startToday": "Start Today",
    "home.ctaTitle": "Forge Your Best Version in the Colony",
    "home.ctaDesc":
      "Take the first step towards mental toughness, self-defense skills, and ultimate conditioning. Start training safely with our coaches.",
    "home.claimPass": "Book a Trial Class",
    "home.commercialGym": "Commercial Gym Routine",
    "home.viewAllFaqs": "View All Membership Policy & FAQs",
    "about.behindColony": "BEHIND THE COLONY",
    "about.ourJourney": "Our Journey",
    "about.headline": "Small But Strong",
    "about.ourCreed": "Our Creed",
    "about.corePhilosophy": "CORE PHILOSOPHY",
    "about.leadership": "Leadership",
    "about.meetFounders": "MEET THE FOUNDERS",
    "about.followInstagram": "Follow on Instagram",
    "about.readyMeet": "Ready to Meet the Colony in Person?",
    "about.readyMeetDesc":
      "Experience our supportive community and technical-led workouts firsthand. Book your trial class today!",
    "programs.trainingDisciplines": "TRAINING DISCIPLINES",
    "programs.notSureTitle": "Not Sure Which Discipline Fits Best?",
    "programs.notSureDesc":
      "Come and consult with our coaches directly at the gym in Sidoarjo. Try a trial class in any of our disciplines and see what matches your rhythm first!",
    "program.classBenefits": "Class Benefits",
    "program.bookTrial": "Book a Trial Class",
    "program.checkSchedule": "Check Class Schedule",
    "program.certifiedInstructors": "Experienced Instructors",
    "program.meetCoachesFor": "MEET THE COACHES FOR",
    "program.coachesDesc":
      "These instructors are experienced practitioners who guide your fitness and technical progress safely.",
    "program.matsAtmosphere": "MATS & SPARRED ATMOSPHERE",
    "program.notFound": "Program Not Found",
    "program.notFoundDesc":
      "The martial arts program you are looking for might have been renamed or moved.",
    "program.backToPrograms": "Back to Programs",
    "membership.readyTake": "Ready to Get Started?",
    "membership.readyTakeDesc":
      "Experience our community and technical workouts with a trial class. No commitments, just come, learn, sweat, and become part of the colony.",

    // Champions
    "champions.eyebrow": "Champions",
    "champions.title": "From training to the podium.",
    "champions.subtitle": "Behind every medal is a story: showing up, getting tired, learning, then stepping up to compete. Here are some Black Ant athletes who competed and brought results home.",
    "champions.pageEyebrow": "Black Ant Champions",
    "champions.pageTitle": "Black Ant Academy Champions",
    "champions.pageSubtitle": "This page is for Black Ant athletes who have competed. It's not only about winning, but about the process: discipline, courage, and always learning.",
    "champions.totalMedals": "Total Medals",
    "champions.gold": "Gold",
    "champions.silver": "Silver",
    "champions.bronze": "Bronze",
    "champions.athletesCompeted": "Athletes Competed",
    "champions.viewAll": "See All Champions",
    "champions.trainWithUs": "Train With Us",
    "champions.viewCard": "View Card",
    "champions.filterAll": "All",
    "champions.filterYear": "Year",
    "champions.empty": "No champions for this filter yet.",
    "champions.privacyNote": "This profile only shows public data: nickname, program, event, medal, and year.",
    "champions.cardLabel": "Champion Card",
    "champions.cardSeries": "Champion Series 2026",
    "champions.flipHint": "Click to flip (tap on mobile)",
    "champions.close": "Close",
    "champions.front.program": "Program",
    "champions.front.result": "Result",
    "champions.front.event": "Event",
    "champions.front.division": "Division",
    "champions.front.year": "Year",
    "champions.front.tier": "Tier",
    "champions.back.profile": "Athlete Profile",
    "champions.back.program": "Program",
    "champions.back.achievement": "Achievement / Tournament",
    "champions.back.story": "Story",
    "champions.back.official": "Official Black Ant Athlete",
    "champions.ctaTitle": "Want to start training too?",
    "champions.ctaDesc": "Come by, try a class, and train with us. Coaches will help you start from the basics.",
    "champions.dummyNote": "Sample display with dummy data. Real data will be shown after confirmation and consent.",
  },
};
