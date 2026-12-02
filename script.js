let currentOwnerPhotoSrc = '322850.jpg';

document.addEventListener('DOMContentLoaded', () => {
  closeLightbox();
  closeCvModal();

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileMenuBtn && mobileMenu) {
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

  // Tombol buka modal CV
  ['btnOpenCvTop', 'btnOpenCvMobile', 'btnOpenCvHero', 'btnOpenCvFooter'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openCvModal();
      });
    }
  });

  // Tombol tutup & aksi di dalam modal CV
  const btnCloseCvModal = document.getElementById('btnCloseCvModal');
  if (btnCloseCvModal) {
    btnCloseCvModal.addEventListener('click', (e) => {
      e.preventDefault();
      closeCvModal();
    });
  }

  const btnDownloadCvHtml = document.getElementById('btnDownloadCvHtml');
  if (btnDownloadCvHtml) {
    btnDownloadCvHtml.addEventListener('click', (e) => {
      e.preventDefault();
      downloadCvFile();
    });
  }

  const btnPrintCvPdf = document.getElementById('btnPrintCvPdf');
  if (btnPrintCvPdf) {
    btnPrintCvPdf.addEventListener('click', (e) => {
      e.preventDefault();
      printCvToPdf();
    });
  }

  // Tombol salin email
  const btnCopyEmail = document.getElementById('btnCopyEmail');
  if (btnCopyEmail) {
    btnCopyEmail.addEventListener('click', () => {
      const emailText = 'khususrpl68@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailText).then(() => {
          btnCopyEmail.textContent = '✓ Tersalin';
          setTimeout(() => {
            btnCopyEmail.textContent = 'Salin Email';
          }, 2000);
        }).catch(() => {
          fallbackCopyText(emailText, btnCopyEmail);
        });
      } else {
        fallbackCopyText(emailText, btnCopyEmail);
      }
    });
  }

  // Lightbox Sertifikat & Proyek
  const certCssCard = document.getElementById('certCssCard');
  if (certCssCard) {
    certCssCard.addEventListener('click', () => {
      openLightbox('certCssImg', 'Introduction to CSS — AHMAD WILDANA F.Y. (CC-RY2CJ6LI)');
    });
  }

  const certHtmlCard = document.getElementById('certHtmlCard');
  if (certHtmlCard) {
    certHtmlCard.addEventListener('click', () => {
      openLightbox('certHtmlImg', 'Introduction to HTML — khususrpl (CC-UNTX2LEZ)');
    });
  }

  const certJsCard = document.getElementById('certJsCard');
  if (certJsCard) {
    certJsCard.addEventListener('click', () => {
      openLightbox('certJsImg', 'Introduction to JavaScript — AHMAD WILDANA F.Y. (CC-TEMY2D8N)');
    });
  }

  const projKasirCard = document.getElementById('projKasirCard');
  if (projKasirCard) {
    projKasirCard.addEventListener('click', () => {
      openLightbox('projKasirImg', 'Projek Mini Kasir — Dokumentasi Aplikasi');
    });
  }

  const projPanganCard = document.getElementById('projPanganCard');
  if (projPanganCard) {
    projPanganCard.addEventListener('click', () => {
      openLightbox('projPanganImg', 'Projek Ketahanan Pangan — Dokumentasi Kegiatan');
    });
  }

  const btnCloseLightbox = document.getElementById('btnCloseLightbox');
  if (btnCloseLightbox) {
    btnCloseLightbox.addEventListener('click', (e) => {
      e.preventDefault();
      closeLightbox();
    });
  }

  const lightboxModal = document.getElementById('lightboxModal');
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
      closeCvModal();
    }
  });
});

function fallbackCopyText(text, buttonEl) {
  const tempInput = document.createElement('input');
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    buttonEl.textContent = '✓ Tersalin';
    setTimeout(() => {
      buttonEl.textContent = 'Salin Email';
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
  if (lightboxTitle) lightboxTitle.textContent = title || 'Preview Gambar';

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
  const photoSource = resolveAbsolutePhotoUrl();
  const printScript = autoPrint
    ? `<script>window.addEventListener('load', function() { setTimeout(function() { window.print(); }, 400); });<\/script>`
    : '';

  return `<!DOCTYPE html>
<html lang="id">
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
      <img class="photo" src="${photoSource}" alt="Foto Ahmad Wildana F.Y." />
      <h3>Kontak &amp; Profil</h3>
      <p><strong>Nama:</strong> AHMAD WILDANA F.Y.</p>
      <p><strong>Jurusan:</strong> RPL</p>
      <p><strong>Email:</strong> khususrpl68@gmail.com</p>
      <p><strong>TikTok:</strong> @energen.coklat1</p>
      <p><strong>IG:</strong> @susu.coklatt19_</p>

      <h3>Keahlian</h3>
      <p>HTML5 • CSS3 • JavaScript • Git • Responsive Web</p>
    </aside>

    <main class="right">
      <h1>AHMAD WILDANA F.Y.</h1>
      <div class="role">Rekayasa Perangkat Lunak (RPL) • Junior Web Developer</div>

      <h2>Ringkasan</h2>
      <p class="summary">Pelajar jurusan Rekayasa Perangkat Lunak (RPL) yang berfokus pada pengembangan website modern, penyusunan struktur halaman semantik, serta antarmuka responsif menggunakan HTML, CSS, dan JavaScript.</p>

      <h2>Pendidikan</h2>
      <div class="box">
        <strong>Rekayasa Perangkat Lunak (RPL)</strong>
        <div class="meta">Fokus pembelajaran: Pemrograman Web &amp; Dasar Rekayasa Perangkat Lunak</div>
      </div>

      <h2>Sertifikasi</h2>
      <div class="box">
        <strong>Introduction to CSS — Sololearn</strong>
        <div class="meta">Atas nama: AHMAD WILDANA F.Y. • ID: CC-RY2CJ6LI • Tanggal: 01 Dec 2026</div>
      </div>
      <div class="box">
        <strong>Introduction to HTML — Sololearn</strong>
        <div class="meta">Atas nama: khususrpl • ID: CC-UNTX2LEZ • Tanggal: 01 Dec 2026</div>
      </div>
      <div class="box">
        <strong>Introduction to JavaScript — Sololearn</strong>
        <div class="meta">Atas nama: AHMAD WILDANA F.Y. • ID: CC-TEMY2D8N • Tanggal: 01 Dec 2026</div>
      </div>

      <h2>Proyek</h2>
      <div class="box">
        <strong>Projek Mini Kasir</strong>
        <div class="meta">Aplikasi mini kasir dengan fitur keranjang belanja, hitung total transaksi, kelola stok produk, dan laporan penjualan.</div>
      </div>
      <div class="box">
        <strong>Projek Ketahanan Pangan</strong>
        <div class="meta">Budidaya tanaman sayuran (kangkung) menggunakan media pot untuk mendukung kemandirian pangan lingkungan.</div>
      </div>
    </main>
  </div>

  <div class="actions-bar">
    <button type="button" class="btn-save" onclick="window.print()">Simpan / Cetak PDF (1 Lembar)</button>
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
    link.download = 'CV_Ahmad_Wildana_FY.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  } catch (e) {
    openCvInNewView(false);
  }
}
