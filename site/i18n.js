/* Sustainability Scool — English/Indonesian toggle.
   English lives in the HTML; this file supplies Indonesian and swaps innerHTML.
   Original English is captured on load, so switching back to EN is exact. */
(function () {
  "use strict";

  var ID = {
    /* nav + buttons */
    "nav.about": "Tentang",
    "nav.who": "Untuk siapa",
    "nav.workshops": "Workshop",
    "nav.impact": "Dampak",
    "nav.involve": "Ikut terlibat",
    "nav.joinArrow": "Ikut Workshop ↗",
    "btn.join": "Ikut Workshop",
    "btn.what": "Apa yang kami lakukan",

    /* hero */
    "hero.kicker": "Wirausaha sosial dari Indonesia",
    "hero.script": "belajar yang menumbuhkan penghidupan",
    "hero.lede": "Kami mengadakan workshop praktis dan terjangkau yang membantu perempuan, keluarga, dan komunitas petani mengubah apa yang sudah mereka miliki — susu segar, kakao, beras, rempah — menjadi usaha kecil dengan nama mereka sendiri.",

    /* about */
    "about.kicker": "Tentang kami",
    "about.h2": "Bukan sekolah biasa.<br>Sebuah <em>Scool</em>.",
    "about.p1": "Sustainability Scool — <strong>SSCool</strong>, karena keberlanjutan seharusnya serius sekaligus menyenangkan — adalah wirausaha sosial yang dibangun di atas satu gagasan: <strong>komunitas tidak seharusnya menjual bahan mentah mereka dengan murah bila mereka bisa membuat sesuatu yang luar biasa darinya.</strong>",
    "about.p2": "Seorang peternak sapi perah di Boyolali menjual susu segar dengan harga sangat rendah. Susu yang sama, di tangannya sendiri, bisa menjadi mozzarella, camembert, atau mentega kultur dengan mereknya sendiri. Workshop kami mengajarkan persis perjalanan itu — produksi, keamanan pangan, pengemasan, penetapan harga — dari panci latihan pertama hingga produk siap jual.",
    "about.p3": "Kami bekerja lintas sepuluh isu global yang saling terhubung, karena sebuah penghidupan tidak pernah hanya soal pangan atau uang semata. Ia menyangkut air, energi, kesehatan, keadilan — semuanya sekaligus.",
    "about.fact1": "merek peserta telah diluncurkan",
    "about.fact2": "wilayah di sabuk susu Jawa",
    "about.fact3": "isu global, satu kelas",

    /* proof / value gap */
    "proof.kicker": "Kenapa ini berhasil",
    "proof.h2": "Susu yang sama,<br>dua cerita berbeda",
    "proof.lede": "Selisih antara yang diterima petani untuk susu mentah dan nilai susu yang sama saat menjadi keju — selisih itulah alasan SSCool ada.",
    "vg.raw": "Dijual mentah",
    "vg.raw.sub": "10 liter susu segar",
    "vg.mult.small": "hingga",
    "vg.made": "Diolah jadi keju",
    "vg.made.sub": "1 kg keju artisan",
    "vg.note": "Perkiraan harga pasar: susu segar tingkat peternak ≈ Rp 7.000/liter; keju artisan lokal ≈ Rp 125.000–159.000/kg, dan dibutuhkan sekitar 10 liter susu untuk membuat 1 kg keju. Workshop kami mengajarkan persis transformasi itu.",
    "stat.brands": "merek lulusan yang dijual hari ini",
    "stat.regions": "wilayah di sabuk susu Jawa",
    "stat.value": "nilai tambah pada susu petani",
    "stat.goals": "Tujuan Global PBB, satu kelas",

    /* venn */
    "venn.purpose": "Tujuan",
    "venn.profit": "Profit",
    "venn.people": "Manusia",
    "venn.planet": "Planet",
    "venn.core": "Berkelanjutan",
    "venn.wellbeing": "Kesejahteraan",

    /* who it's for */
    "who.kicker": "Untuk siapa",
    "who.h2": "Dibuat untuk<br>tangan yang sibuk",
    "who.lede": "Anda tidak perlu modal, ijazah, atau rencana bisnis untuk ikut — cukup apa yang sudah ada di dapur, kebun, atau lingkungan Anda.",
    "who.c1.h3": "Perempuan &amp; kelompok perempuan",
    "who.c1.p": "Sebagian besar peserta kami adalah perempuan — dari lingkar memasak desa hingga pelatihan bersertifikat yang digelar bersama kelompok perempuan komunitas di seluruh Jawa.",
    "who.c2.h3": "Keluarga &amp; produsen rumahan",
    "who.c2.p": "Rumah tangga yang sudah memasak atau mengolah pangan di rumah dan ingin mengubah resep keluarga — atau susu hari itu — menjadi penghasilan tambahan yang tetap.",
    "who.c3.h3": "Komunitas peternak &amp; petani",
    "who.c3.p": "Petani di sabuk susu Jawa — Boyolali, Wonosobo, Yogyakarta, Bogor — yang menjual susu mentah dengan harga sangat rendah dan bisa memperoleh jauh lebih banyak dari keju dan mentega.",
    "who.c4.h3": "Calon wirausaha sosial",
    "who.c4.p": "Siapa pun yang ingin membangun usaha kecil di sekitar salah satu dari sepuluh isu — kami membahas produksi, keamanan pangan, pengemasan, penetapan harga, dan branding.",

    /* workshops */
    "ws.kicker": "Workshop",
    "ws.h2": "Praktik langsung,<br>sejak hari pertama",
    "ws.lede": "Setiap workshop dimulai dari sesuatu yang sudah ditanam, diperah, atau dipanen petani — dan berakhir dengan produk yang bisa dijual. Dari lingkar memasak komunitas hingga pelatihan bersertifikat, beginilah satu bulan di SSCool.",
    "flagship.label": "Program unggulan",
    "flagship.h3": "Susu artisan &amp; pembuatan keju",
    "flagship.p": "Jalur terlama kami membawa peserta dari satu panci susu segar bersama menuju mozzarella, cheddar, gouda, camembert, halloumi, dan mentega kultur yang siap pasar — melalui lingkar memasak desa, teori kelas, dan pelatihan komunitas bersertifikat seperti <em>\"Pelatihan Keju Ekonomis Terproses Bersama\"</em>, pelatihan keju olahan ekonomis kami untuk kelompok perempuan.",
    "flagship.s1": "<span>01</span>Lingkar memasak komunitas",
    "flagship.s2": "<span>02</span>Kelas &amp; teori keamanan pangan",
    "flagship.s3": "<span>03</span>Pengemasan, pelabelan &amp; harga",
    "flagship.s4": "<span>04</span>Luncurkan dengan merek Anda sendiri",

    /* workshop tags */
    "tag.food": "Pangan",
    "tag.foodwaste": "Pangan · Limbah",
    "tag.community": "Komunitas",
    "tag.foodhealth": "Pangan · Kesehatan",
    "tag.water": "Air",
    "tag.healthwaste": "Kesehatan · Limbah",
    "tag.communitysumba": "Komunitas · Sumba",
    "tag.biodiversity": "Keanekaragaman Hayati",

    /* workshop cards */
    "ws.c1.title": "Dasar Kue &amp; Roti",
    "ws.c1.out": "Dari oven rumah ke pesanan berbayar.",
    "ws.c2.title": "Cokelat Bean-to-Bar",
    "ws.c2.out": "Ubah kakao lokal menjadi cokelat batang bermerek.",
    "ws.c3.title": "Fermentasi Cuka Beras",
    "ws.c3.out": "Produk tahan simpan dari beras berlebih.",
    "ws.c4.title": "Fondue Keju Bersama",
    "ws.c4.out": "Saat petani mencicipi apa yang bisa dihasilkan susu mereka.",
    "ws.c5.title": "Tempe &amp; Almond",
    "ws.c5.out": "Produk protein terjangkau untuk dijual di sekitar.",
    "ws.c6.title": "Filter Air Komunitas",
    "ws.c6.out": "Air bersih, dibangun dan dirawat oleh warga desa.",
    "ws.c7.title": "Sabun Alami &amp; Krim Tangan",
    "ws.c7.out": "Rempah kebun menjadi lini produk perawatan rumah.",
    "ws.c8.title": "Kunjungan Rumah Aman Donders",
    "ws.c8.out": "Berbagi keterampilan yang mendanai kerja komunitas.",
    "ws.c9.title": "Budidaya Vanili",
    "ws.c9.out": "Komoditas bernilai tinggi untuk lahan petani kecil.",
    "ws.c10.title": "Keju Camembert",
    "ws.c10.out": "Produk premium dari susu segar sehari-hari.",
    "ws.c11.title": "Membuat Cokelat Batang",
    "ws.c11.out": "Batang pertama, pelanggan pertama.",
    "ws.hint": "geser&nbsp;·&nbsp;gulir&nbsp;→",

    /* moments */
    "mom.kicker": "Momen nyata",
    "mom.h2": "Satu panci bersama,<br>satu langkah",
    "mom.cap1": "Hari kelulusan, pelatihan pembuatan keju",
    "mom.cap2": "Lingkar memasak desa",
    "mom.cap3": "Menyajikan hasil buatan kami",
    "mom.cap4": "Sesi susu di ruang terbuka",

    /* impact */
    "imp.kicker": "Dampak",
    "imp.h2": "Dari workshop<br>ke rak toko",
    "imp.lede": "Lulusan tidak pulang membawa sertifikat — mereka pulang membawa produk. Ini adalah merek nyata yang dirintis peserta workshop di seluruh Jawa, beberapa di antaranya bersertifikat halal dan sudah dijual hari ini.",
    "imp.caption": "Setiap produk di sini bermula sebagai batch latihan.",
    "imp.b1": "Mentega kultur buatan rumah — Dataran Tinggi Wonosobo",
    "imp.b2": "Mozzarella &amp; cheddar alami — Boyolali",
    "imp.b3": "Mozzarella &amp; gouda artisan Indonesia — Yogyakarta",
    "imp.b4": "Mozzarella &amp; halloumi halal — Bogor",
    "imp.b5": "Mentega kemasan skala kecil",
    "imp.b6": "Cheddar batangan",
    "imp.b7": "Blok keju artisan",
    "imp.b8": "Cheddar &amp; cotija bersertifikat halal",
    "imp.b9": "Irisan keju olahan",
    "imp.b10": "Porsi keju iris",
    "imp.note": "…plus keju biru, cheddar kambing, halloumi, dan lebih banyak lagi dari para lulusan yang kami banggakan.",

    /* values */
    "val.kicker": "Nilai kami",
    "val.h2": "Kami menyebutnya<br><em class=\"script\">freedom</em>",
    "val.lede": "Tujuh komitmen yang membentuk setiap workshop, kemitraan, dan produk.",
    "val.f1": "<strong>Focus</strong> pada keberlanjutan",
    "val.f2": "<strong>Respect</strong> terhadap manusia dan alam",
    "val.f3": "<strong>Embrace</strong> keberagaman",
    "val.f4": "<strong>Empower</strong> individu, keluarga &amp; komunitas",
    "val.f5": "<strong>Drive</strong> perubahan positif",
    "val.f6": "<strong>Openly</strong> kolaboratif",
    "val.f7": "<strong>Mindful</strong>",

    /* sdg */
    "sdg.kicker": "Bidang kerja",
    "sdg.h2": "Selaras dengan<br>Tujuan Global PBB",
    "sdg.lede": "Sepuluh bidang kerja kami selaras dengan Tujuan Pembangunan Berkelanjutan (SDGs) PBB. Setiap workshop bermula dari salah satunya — dan berakhir dengan sesuatu yang bisa Anda pegang, makan, gunakan, atau jual.",

    /* get involved */
    "inv.kicker": "Ikut terlibat",
    "inv.h2": "Lebih dari satu cara<br>untuk menumbuhkan ini",
    "inv.teach.h3": "Jadi pengajar",
    "inv.teach.p": "Anda pembuat keju, pembuat roti, petani, atau ahli pangan? Bagikan keahlian Anda. Kami selalu mencari praktisi untuk memimpin workshop atau membimbing kelompok perempuan.",
    "inv.teach.cta": "Ajar sebuah workshop",
    "inv.give.h3": "Dukung kerja kami",
    "inv.give.p": "Setiap donasi membantu menutup biaya bahan, peralatan, dan perjalanan untuk menjangkau satu desa lagi. Danai satu kursi, satu paket awal, atau satu pelatihan penuh.",
    "inv.give.cta": "Donasi",

    /* cta */
    "cta.script": "ayo buat sesuatu bersama kami",
    "cta.title": "Tangan Anda sudah tahu caranya.<br>Kami ajarkan sisanya.",

    /* footer */
    "footer.tag": "Menumbuhkan kesadaran, membangun keterampilan, menumbuhkan ekonomi lokal — Indonesia.",
    "footer.explore": "Jelajahi",
    "footer.hello": "Sapa kami",
    "footer.fine": "Sustainability Scool (SSCool). Profit · Manusia · Planet — Berkelanjutan."
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var originals = nodes.map(function (el) { return el.innerHTML; });

  function apply(lang) {
    document.documentElement.lang = lang;
    nodes.forEach(function (el, i) {
      var k = el.getAttribute("data-i18n");
      if (lang === "id" && Object.prototype.hasOwnProperty.call(ID, k)) {
        el.innerHTML = ID[k];
      } else {
        el.innerHTML = originals[i];
      }
    });
    var btn = document.querySelector(".lang-toggle");
    if (btn) {
      btn.textContent = lang === "en" ? "ID" : "EN";
      btn.setAttribute("aria-label", lang === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English");
    }
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  var saved = "en";
  try { saved = localStorage.getItem("lang") || "en"; } catch (e) {}
  apply(saved);

  var toggle = document.querySelector(".lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(document.documentElement.lang === "en" ? "id" : "en");
    });
  }
})();
