let currentLang = 'id';
let currentOwnerPhotoSrc = '322850.jpg';

const TRANSLATIONS = {
  id: {
    pageTitle: 'Ahmad Wildana F.Y. | Portofolio Web Developer',
    langTopBtn: '🌐 EN',
    langMobileBtn: '🌐 Ganti ke English (EN)',
    navHome: 'Home',
    navAbout: 'Tentang',
    navSkills: 'Keahlian',
    navCerts: 'Sertifikat',
    navProjects: 'Proyek',
    navContact: 'Kontak',
    btnCvTop: 'Unduh CV',
    btnCvFull: 'Unduh CV Lengkap',
    heroBadge: 'Rekayasa Perangkat Lunak (RPL) • Web Developer',
    heroGreeting: 'Halo, Saya',
    heroDesc: 'Pelajar jurusan <strong>Rekayasa Perangkat Lunak (khususrpl)</strong> yang berfokus pada pengembangan website modern, tata letak responsif, dan penulisan kode terstruktur menggunakan HTML, CSS, dan JavaScript.',
    btnCvPdf: '⬇ Unduh CV (PDF)',
    btnSeeProjects: 'Lihat Proyek',
    btnSeeCerts: 'Lihat Sertifikat',
    statCerts: 'Sertifikat Resmi',
    statMajor: 'Bidang Keahlian',
    statSpirit: 'Semangat Belajar',
    photoRole: 'PEMILIK PORTOFOLIO',
    btnLoadPhoto: '📂 Muat Foto Profil (322850.jpg)',
    aboutEyebrow: '// Tentang Saya',
    aboutTitle: 'Mengenal Lebih Dekat <span class="text-gradient">Ahmad Wildana F.Y.</span>',
    aboutDesc: 'Saya adalah pelajar jurusan Rekayasa Perangkat Lunak (RPL) yang menekuni pengembangan web dan logika pemrograman. Saya terbiasa menyusun aplikasi sederhana, halaman web responsif, serta terus meningkatkan keterampilan melalui latihan proyek dan sertifikasi.',
    skillsTitle: 'Keahlian & Teknologi',
    skillHtmlDesc: 'Struktur Web Semantik',
    skillCssDesc: 'Styling & Layout Responsif',
    skillJsDesc: 'Logika & Interaksi Aplikasi',
    skillGitDesc: 'Manajemen Kode & Publikasi',
    certsEyebrow: '// Pencapaian & Lisensi',
    certsTitle: 'Sertifikat Kompetensi',
    certsSub: 'Klik kartu sertifikat untuk memperbesar tampilan.',
    zoomCert: 'Perbesar Sertifikat',
    zoomImage: 'Perbesar Gambar',
    issuedTo: 'Atas nama',
    certCssTitle: 'Introduction to CSS — AHMAD WILDANA F.Y. (CC-RY2CJ6LI)',
    certHtmlTitle: 'Introduction to HTML — khususrpl (CC-UNTX2LEZ)',
    certJsTitle: 'Introduction to JavaScript — AHMAD WILDANA F.Y. (CC-TEMY2D8N)',
    projectsEyebrow: '// Karya Pilihan',
    projectsTitle: 'Proyek',
    projectsSub: 'Dokumentasi hasil latihan dan aplikasi yang telah dibuat.',
    projKasirTag: 'Projek Mini Kasir',
    projKasirTitle: 'Projek Mini Kasir',
    projKasirDesc: 'Aplikasi mini kasir dengan fitur keranjang belanja, perhitungan subtotal dan total belanja (seperti item Beras 5 kg dan Mi instan), menu kelola produk dan stok, serta laporan penjualan dan stok menipis.',
    projKasirLightbox: 'Projek Mini Kasir — Dokumentasi Aplikasi',
    projPanganTag: 'Projek Ketahanan Pangan',
    projPanganTitle: 'Projek Ketahanan Pangan',
    projPanganDesc: 'Kegiatan budidaya tanaman sayuran (kangkung) dalam media pot sebagai langkah nyata kemandirian pangan lingkungan rumah dan sekolah.',
    projPanganLightbox: 'Projek Ketahanan Pangan — Dokumentasi Kegiatan',
    projWebTitle: 'Website Portofolio Pribadi',
    projWebDesc: 'Website portofolio responsif untuk menampilkan profil, keahlian RPL, galeri sertifikat, dokumentasi proyek, serta fitur CV satu lembar siap cetak/PDF.',
    contactEyebrow: '// Kontak & Media Sosial',
    contactTitle: 'Hubungi Ahmad Wildana F.Y.',
    emailLabel: 'Email',
    emailBtn: 'Email',
    copyEmail: 'Salin Email',
    copiedEmail: '✓ Tersalin',
    copyright: '© 2026 Ahmad Wildana F.Y. • khususrpl68@gmail.com',
    closeBtn: 'Tutup ✕',
    cvPreviewTitle: 'Pratinjau CV (1 Lembar)',
    cvSavePdf: '⬇ Simpan / Cetak PDF',
    cvDownloadHtml: '💾 Unduh (.html)',
    cvContactTitle: 'Kontak & Profil',
    cvNameLabel: 'Nama:',
    cvMajorLabel: 'Jurusan:',
    cvSkillsTitle: 'Keahlian',
    cvChipResponsive: 'Responsive Web',
    cvRole: 'Rekayasa Perangkat Lunak (RPL) • Junior Web Developer',
    cvSummaryHeading: 'Ringkasan',
    cvSummaryText: 'Pelajar jurusan Rekayasa Perangkat Lunak (RPL) yang berfokus pada pengembangan website modern, penyusunan struktur halaman semantik, serta antarmuka responsif menggunakan HTML, CSS, dan JavaScript.',
    cvEduHeading: 'Pendidikan',
    cvEduMajor: 'Rekayasa Perangkat Lunak (RPL)',
    cvEduBadge: 'Kejuruan',
    cvEduDesc: 'Fokus pembelajaran: Pemrograman Web, Pengembangan Antarmuka, dan Dasar Rekayasa Perangkat Lunak.',
    cvCertHeading: 'Sertifikasi',
    cvIssuedBy: 'Atas nama',
    cvProjHeading: 'Proyek',
    cvProj1Title: 'Projek Mini Kasir',
    cvProj1Desc: 'Aplikasi mini kasir dengan fitur keranjang belanja, hitung total transaksi, kelola stok produk, dan laporan penjualan.',
    cvProj2Title: 'Projek Ketahanan Pangan',
    cvProj2Desc: 'Budidaya tanaman sayuran (kangkung) menggunakan media pot untuk mendukung kemandirian pangan lingkungan.',
    cvDocRole: 'Rekayasa Perangkat Lunak (RPL) • Junior Web Developer',
    cvSaveButtonDoc: 'Simpan / Cetak PDF (1 Lembar)'
  },
  en: {
    pageTitle: 'Ahmad Wildana F.Y. | Web Developer Portfolio',
    langTopBtn: '🌐 ID',
    langMobileBtn: '🌐 Switch to Indonesian (ID)',
    navHome: 'Home',
    navAbout: 'About',
    navSkills: 'Skills',
    navCerts: 'Certificates',
    navProjects: 'Projects',
    navContact: 'Contact',
    btnCvTop: 'Download CV',
    btnCvFull: 'Download Full CV',
    heroBadge: 'Software Engineering (RPL) • Web Developer',
    heroGreeting: "Hi, I'm",
    heroDesc: '<strong>Software Engineering (khususrpl)</strong> student focused on building modern websites, responsive layouts, and clean structured code using HTML, CSS, and JavaScript.',
    btnCvPdf: '⬇ Download CV (PDF)',
    btnSeeProjects: 'View Projects',
    btnSeeCerts: 'View Certificates',
    statCerts: 'Official Certificates',
    statMajor: 'Major Field',
    statSpirit: 'Learning Spirit',
    photoRole: 'PORTFOLIO OWNER',
    btnLoadPhoto: '📂 Load Profile Photo (322850.jpg)',
    aboutEyebrow: '// About Me',
    aboutTitle: 'Get to Know <span class="text-gradient">Ahmad Wildana F.Y.</span>',
    aboutDesc: 'I am a Software Engineering (RPL) student passionate about web development and programming logic. I build practical applications and responsive web pages while growing through hands-on projects and certifications.',
    skillsTitle: 'Skills & Technologies',
    skillHtmlDesc: 'Semantic Web Structure',
    skillCssDesc: 'Styling & Responsive Layout',
    skillJsDesc: 'Logic & App Interactivity',
    skillGitDesc: 'Code Management & Hosting',
    certsEyebrow: '// Achievements & Credentials',
    certsTitle: 'Certificates',
    certsSub: 'Click any certificate card to view it in full size.',
    zoomCert: 'Zoom Certificate',
    zoomImage: 'Zoom Image',
    issuedTo: 'Issued to',
    certCssTitle: 'Introduction to CSS — AHMAD WILDANA F.Y. (CC-RY2CJ6LI)',
    certHtmlTitle: 'Introduction to HTML — khususrpl (CC-UNTX2LEZ)',
    certJsTitle: 'Introduction to JavaScript — AHMAD WILDANA F.Y. (CC-TEMY2D8N)',
    projectsEyebrow: '// Featured Work',
    projectsTitle: 'Projects',
    projectsSub: 'Documentation of practice work and applications built.',
    projKasirTag: 'Mini Cashier Project',
    projKasirTitle: 'Mini Cashier Project',
    projKasirDesc: 'Mini cashier application featuring a shopping cart, subtotal and total calculation (such as Beras 5 kg and Mi instan), product and stock management, plus sales and low-stock reports.',
    projKasirLightbox: 'Mini Cashier Project — Application Preview',
    projPanganTag: 'Food Security Project',
    projPanganTitle: 'Food Security Project',
    projPanganDesc: 'Growing water spinach (kangkung) in pots as a practical step toward food self-reliance at home and school.',
    projPanganLightbox: 'Food Security Project — Activity Preview',
    projWebTitle: 'Personal Portfolio Website',
    projWebDesc: 'Responsive portfolio website showcasing profile, RPL skills, certificate gallery, project highlights, and a printable one-page CV.',
    contactEyebrow: '// Contact & Social Media',
    contactTitle: 'Contact Ahmad Wildana F.Y.',
    emailLabel: 'Email',
    emailBtn: 'Email',
    copyEmail: 'Copy Email',
    copiedEmail: '✓ Copied',
    copyright: '© 2026 Ahmad Wildana F.Y. • khususrpl68@gmail.com',
    closeBtn: 'Close ✕',
    cvPreviewTitle: 'CV Preview (1 Page)',
    cvSavePdf: '⬇ Save / Print PDF',
    cvDownloadHtml: '💾 Download (.html)',
    cvContactTitle: 'Contact & Profile',
    cvNameLabel: 'Name:',
    cvMajorLabel: 'Major:',
    cvSkillsTitle: 'Skills',
    cvChipResponsive: 'Responsive Web',
    cvRole: 'Software Engineering (RPL) • Junior Web Developer',
    cvSummaryHeading: 'Summary',
    cvSummaryText: 'Software Engineering (RPL) student focused on modern web development, semantic page structure, and responsive user interfaces using HTML, CSS, and JavaScript.',
    cvEduHeading: 'Education',
    cvEduMajor: 'Software Engineering (RPL)',
    cvEduBadge: 'Vocational',
    cvEduDesc: 'Focus areas: Web Programming, Interface Development, and Software Engineering Fundamentals.',
    cvCertHeading: 'Certifications',
    cvIssuedBy: 'Issued to',
    cvProjHeading: 'Projects',
    cvProj1Title: 'Mini Cashier Project',
    cvProj1Desc: 'Mini cashier application with shopping cart, total calculation, product stock management, and sales reports.',
    cvProj2Title: 'Food Security Project',
    cvProj2Desc: 'Cultivating vegetables (kangkung) in pots to support local food sustainability.',
    cvDocRole: 'Software Engineering (RPL) • Junior Web Developer',
    cvSaveButtonDoc: 'Save / Print PDF (1 Page)'
  }
};

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'id';
  const dict = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  const btnTop = document.getElementById('btnToggleLangTop');
  const btnMob = document.getElementById('btnToggleLangMobile');
  if (btnTop) btnTop.textContent = dict.langTopBtn;
  if (btnMob) btnMob.textContent = dict.langMobileBtn;
}

function toggleLanguage() {
  applyLanguage(currentLang === 'id' ? 'en' : 'id');
}

window.applyLanguage = applyLanguage;
window.toggleLanguage = toggleLanguage;

function bindAllAppEvents() {
  ['btnToggleLangTop', 'btnToggleLangMobile'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn && !btn.dataset.appLangBound) {
      btn.dataset.appLangBound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleLanguage();
      });
    }
  });

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu && !mobileMenuBtn.dataset.appMenuBound) {
    mobileMenuBtn.dataset.appMenuBound = '1';
    mobileMenuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  ['btnOpenCvTop', 'btnOpenCvMobile', 'btnOpenCvHero'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && !el.dataset.appCvOpenBound) {
      el.dataset.appCvOpenBound = '1';
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openCvModal();
      });
    }
  });

  const btnCloseCvModal = document.getElementById('btnCloseCvModal');
  if (btnCloseCvModal && !btnCloseCvModal.dataset.appCvCloseBound) {
    btnCloseCvModal.dataset.appCvCloseBound = '1';
    btnCloseCvModal.addEventListener('click', (e) => {
      e.preventDefault();
      closeCvModal();
    });
  }

  const btnDownloadCvHtml = document.getElementById('btnDownloadCvHtml');
  if (btnDownloadCvHtml && !btnDownloadCvHtml.dataset.appCvDlBound) {
    btnDownloadCvHtml.dataset.appCvDlBound = '1';
    btnDownloadCvHtml.addEventListener('click', (e) => {
      e.preventDefault();
      downloadCvFile();
    });
  }

  const btnPrintCvPdf = document.getElementById('btnPrintCvPdf');
  if (btnPrintCvPdf && !btnPrintCvPdf.dataset.appCvPrintBound) {
    btnPrintCvPdf.dataset.appCvPrintBound = '1';
    btnPrintCvPdf.addEventListener('click', (e) => {
      e.preventDefault();
      printCvToPdf();
    });
  }

  const btnCopyEmail = document.getElementById('btnCopyEmail');
  if (btnCopyEmail && !btnCopyEmail.dataset.appCopyBound) {
    btnCopyEmail.dataset.appCopyBound = '1';
    btnCopyEmail.addEventListener('click', () => {
      const emailText = 'khususrpl68@gmail.com';
      const dict = TRANSLATIONS[currentLang];
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailText).then(() => {
          btnCopyEmail.textContent = dict.copiedEmail;
          setTimeout(() => {
            btnCopyEmail.textContent = TRANSLATIONS[currentLang].copyEmail;
          }, 2000);
        }).catch(() => {
          fallbackCopyText(emailText, btnCopyEmail);
        });
      } else {
        fallbackCopyText(emailText, btnCopyEmail);
      }
    });
  }

  const lightboxItems = [
    { cardId: 'certCssCard', imgId: 'certCssImg', key: 'certCssTitle' },
    { cardId: 'certHtmlCard', imgId: 'certHtmlImg', key: 'certHtmlTitle' },
    { cardId: 'certJsCard', imgId: 'certJsImg', key: 'certJsTitle' },
    { cardId: 'projKasirCard', imgId: 'projKasirImg', key: 'projKasirLightbox' },
    { cardId: 'projPanganCard', imgId: 'projPanganImg', key: 'projPanganLightbox' }
  ];

  lightboxItems.forEach((item) => {
    const cardEl = document.getElementById(item.cardId);
    if (cardEl && !cardEl.dataset.appLbBound) {
      cardEl.dataset.appLbBound = '1';
      cardEl.addEventListener('click', () => {
        openLightbox(item.imgId, TRANSLATIONS[currentLang][item.key]);
      });
    }
  });

  const btnCloseLightbox = document.getElementById('btnCloseLightbox');
  if (btnCloseLightbox && !btnCloseLightbox.dataset.appLbCloseBound) {
    btnCloseLightbox.dataset.appLbCloseBound = '1';
    btnCloseLightbox.addEventListener('click', (e) => {
      e.preventDefault();
      closeLightbox();
    });
  }

  const lightboxModal = document.getElementById('lightboxModal');
  if (lightboxModal && !lightboxModal.dataset.appLbBackdropBound) {
    lightboxModal.dataset.appLbBackdropBound = '1';
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  closeLightbox();
  closeCvModal();
  applyLanguage('id');
  bindAllAppEvents();
});

window.addEventListener('load', () => {
  bindAllAppEvents();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLightbox();
    closeCvModal();
  }
});

function fallbackCopyText(text, buttonEl) {
  const tempInput = document.createElement('input');
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    buttonEl.textContent = TRANSLATIONS[currentLang].copiedEmail;
    setTimeout(() => {
      buttonEl.textContent = TRANSLATIONS[currentLang].copyEmail;
    }, 2000);
  } catch (e) {
    buttonEl.textContent = text;
  }
  document.body.removeChild(tempInput);
}

function handlePhotoUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    currentOwnerPhotoSrc = e.target.result;
    const ownerPhotoMain = document.getElementById('ownerPhotoMain');
    const cvOwnerPhoto = document.getElementById('cvOwnerPhoto');

    if (ownerPhotoMain) ownerPhotoMain.src = currentOwnerPhotoSrc;
    if (cvOwnerPhoto) cvOwnerPhoto.src = currentOwnerPhotoSrc;
  };
  reader.readAsDataURL(file);
}

function openLightbox(imgId, title) {
  const sourceImg = document.getElementById(imgId);
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxModal = document.getElementById('lightboxModal');

  if (!lightboxImage || !lightboxModal) return;

  const imgSrc = sourceImg ? (sourceImg.currentSrc || sourceImg.src || sourceImg.getAttribute('src')) : '';
  lightboxImage.src = imgSrc;
  if (lightboxTitle) lightboxTitle.textContent = title || 'Preview';

  lightboxModal.classList.remove('hidden');
  lightboxModal.style.display = 'flex';
}

function closeLightbox() {
  const lightboxModal = document.getElementById('lightboxModal');
  if (lightboxModal) {
    lightboxModal.classList.add('hidden');
    lightboxModal.style.display = 'none';
  }
}

function openCvModal() {
  const cvOwnerPhoto = document.getElementById('cvOwnerPhoto');
  const cvModal = document.getElementById('cvModal');

  if (cvOwnerPhoto) {
    const mainImg = document.getElementById('ownerPhotoMain');
    cvOwnerPhoto.src = currentOwnerPhotoSrc || (mainImg ? mainImg.src : '322850.jpg');
  }

  if (cvModal) {
    cvModal.classList.remove('hidden');
    cvModal.style.display = 'flex';
  }
}

function closeCvModal() {
  const cvModal = document.getElementById('cvModal');
  if (cvModal) {
    cvModal.classList.add('hidden');
    cvModal.style.display = 'none';
  }
}

function resolveAbsolutePhotoUrl() {
  if (currentOwnerPhotoSrc && currentOwnerPhotoSrc.startsWith('data:')) {
    return currentOwnerPhotoSrc;
  }
  const mainImg = document.getElementById('ownerPhotoMain');
  if (mainImg && mainImg.src) {
    return mainImg.src;
  }
  return '322850.jpg';
}

function buildCvDocumentHtml(autoPrint) {
  const d = TRANSLATIONS[currentLang];
  const photoSource = resolveAbsolutePhotoUrl();
  const printScript = autoPrint
    ? `<script>window.addEventListener('load', function() { setTimeout(function() { window.print(); }, 400); });<\/script>`
    : '';

  return `<!DOCTYPE html>
<html lang="${currentLang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CV - Ahmad Wildana F.Y.</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Arial, sans-serif;
      color: #0f172a;
      background: #f1f5f9;
      padding: 14px;
      line-height: 1.45;
    }
    .page {
      max-width: 860px;
      margin: 0 auto;
      background: #ffffff;
      display: flex;
      flex-direction: row;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.1);
    }
    .left {
      width: 34%;
      background: #0f172a;
      color: #f8fafc;
      padding: 18px 14px;
    }
    .photo {
      width: 100%;
      max-width: 145px;
      aspect-ratio: 3 / 4;
      object-fit: cover;
      object-position: top;
      border-radius: 10px;
      border: 2px solid #10b981;
      display: block;
      margin: 0 auto 14px;
    }
    .left h3 {
      font-size: 10.5px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #34d399;
      border-bottom: 1px solid rgba(255,255,255,0.16);
      padding-bottom: 4px;
      margin: 12px 0 6px;
    }
    .left p {
      font-size: 11px;
      color: #e2e8f0;
      margin-bottom: 4px;
      word-break: break-word;
    }
    .right {
      width: 66%;
      padding: 18px 22px;
      background: #ffffff;
    }
    h1 {
      font-size: 20px;
      color: #0f172a;
    }
    .role {
      color: #059669;
      font-weight: 700;
      font-size: 11.5px;
      margin: 2px 0 10px;
      padding-bottom: 8px;
      border-bottom: 2px solid #e2e8f0;
    }
    h2 {
      font-size: 10.5px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #059669;
      margin: 10px 0 4px;
    }
    .summary {
      font-size: 11.5px;
      color: #334155;
    }
    .box {
      background: #f8fafc;
      border-left: 3px solid #10b981;
      padding: 6px 10px;
      border-radius: 0 7px 7px 0;
      margin-bottom: 5px;
      font-size: 11.5px;
    }
    .meta {
      font-size: 10.5px;
      color: #475569;
      margin-top: 2px;
    }
    .actions-bar {
      max-width: 860px;
      margin: 12px auto 0;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    .btn-save {
      background: #059669;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 10px 16px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    @page { size: A4 portrait; margin: 8mm; }
    @media print {
      body { background: #ffffff; padding: 0; }
      .page { box-shadow: none; border-radius: 0; max-width: 100%; }
      .actions-bar { display: none; }
    }
  </style>
</head>
<body>
  <div class="page">
    <aside class="left">
      <img class="photo" src="${photoSource}" alt="Ahmad Wildana F.Y." />
      <h3>${d.cvContactTitle}</h3>
      <p><strong>${d.cvNameLabel}</strong> AHMAD WILDANA F.Y.</p>
      <p><strong>${d.cvMajorLabel}</strong> RPL</p>
      <p><strong>Email:</strong> khususrpl68@gmail.com</p>
      <p><strong>TikTok:</strong> @energen.coklat1</p>
      <p><strong>IG:</strong> @susu.coklatt19_</p>

      <h3>${d.cvSkillsTitle}</h3>
      <p>HTML5 • CSS3 • JavaScript • Git • ${d.cvChipResponsive}</p>
    </aside>

    <main class="right">
      <h1>AHMAD WILDANA F.Y.</h1>
      <div class="role">${d.cvDocRole}</div>

      <h2>${d.cvSummaryHeading}</h2>
      <p class="summary">${d.cvSummaryText}</p>

      <h2>${d.cvEduHeading}</h2>
      <div class="box">
        <strong>${d.cvEduMajor}</strong>
        <div class="meta">${d.cvEduDesc}</div>
      </div>

      <h2>${d.cvCertHeading}</h2>
      <div class="box">
        <strong>Introduction to CSS — Sololearn</strong>
        <div class="meta">${d.cvIssuedBy}: AHMAD WILDANA F.Y. • ID: CC-RY2CJ6LI • 01 Dec 2026</div>
      </div>
      <div class="box">
        <strong>Introduction to HTML — Sololearn</strong>
        <div class="meta">${d.cvIssuedBy}: khususrpl • ID: CC-UNTX2LEZ • 01 Dec 2026</div>
      </div>
      <div class="box">
        <strong>Introduction to JavaScript — Sololearn</strong>
        <div class="meta">${d.cvIssuedBy}: AHMAD WILDANA F.Y. • ID: CC-TEMY2D8N • 01 Dec 2026</div>
      </div>

      <h2>${d.cvProjHeading}</h2>
      <div class="box">
        <strong>${d.cvProj1Title}</strong>
        <div class="meta">${d.cvProj1Desc}</div>
      </div>
      <div class="box">
        <strong>${d.cvProj2Title}</strong>
        <div class="meta">${d.cvProj2Desc}</div>
      </div>
    </main>
  </div>

  <div class="actions-bar">
    <button type="button" class="btn-save" onclick="window.print()">${d.cvSaveButtonDoc}</button>
  </div>
  ${printScript}
</body>
</html>`;
}

function openCvInNewView(autoPrint) {
  const cvHtml = buildCvDocumentHtml(autoPrint);
  try {
    const blob = new Blob([cvHtml], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const opened = window.open(blobUrl, '_blank');
    if (!opened) {
      window.location.href = blobUrl;
    }
    setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
  } catch (e) {
    const dataUrl = 'data:text/html;charset=utf-8,' + encodeURIComponent(cvHtml);
    window.open(dataUrl, '_blank');
  }
}

function printCvToPdf() {
  openCvInNewView(true);
}

function downloadCvFile() {
  const cvHtml = buildCvDocumentHtml(false);
  try {
    const blob = new Blob([cvHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CV_Ahmad_Wildana_FY_${currentLang.toUpperCase()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  } catch (e) {
    openCvInNewView(false);
  }
}
