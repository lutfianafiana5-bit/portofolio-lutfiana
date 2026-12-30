/* data.js - isi portofolio. Ubah file ini untuk memperbarui konten. */

const DATA_VERSION = "1.0";

// Profil singkat. TODO: hero memakai "DATA SCIENCE | DATA ANALYST" sesuai brief;
// di docx tagline-nya "Product Management  |  Project Management  |  Data Analyst  |  Data Science" (lihat profile.tagline).
const PROFILE = {
 "name": "LUTFIANA PUTRI AMALIA",
 "heroRole": "PRODUCT\u00a0MANAGEMENT | PROJECT\u00a0MANAGEMENT\nDATA\u00a0ANALYST | DATA\u00a0SCIENCE",
 "year": 2026,
 "tagline": "Product Manager  |  Data Engineer  |  ML Engineer  |  Data Analyst",
 "summary": "Mahasiswi Sistem Informasi semester 6 yang terbuka untuk magang di bidang Product Management, Project Management, Data Analyst, dan Data Science. Di Academya Arkavidia 11.0 (career path Product Manager), saya bersama tim mengerjakan studi kasus IdeaBox Telkom: PRD, prioritisasi MoSCoW, roadmap, backlog Jira, dan metrik produk. Latar belakang data tetap menjadi kekuatan saya: memimpin Product Discovery serta membangun pipeline ETL dan model ML untuk GluCare (Penghargaan Proyek Terbaik), membangun REST API untuk serving model di SISTECH RISTEK Fasilkom UI, dan menyusun strategi produk serta model finansial sebagai Semi-Finalis VBCC 2026 x BNI Ventures.",
 "quote": "Saya ingin menjembatani pengguna, bisnis, dan tim teknis: mengubah masalah menjadi prioritas yang jelas, rencana yang bisa dijalankan, dan hasil yang terukur.",
 "university": "S1 Sistem Informasi · Universitas Pamulang, Kampus Serang"
};

const SUBTITLES = {
 "projects": "Enam proyek: product management, AI kesehatan, MLOps, dan business case",
 "about": "Ringkasan profil, capaian, dan keahlian",
 "experience": "Pengalaman belajar dan pendidikan",
 "certs": "Sertifikat dan penghargaan, dengan keterangan sesuai yang tertera pada sertifikat",
 "orgs": "Leadership & Soft Skills",
 "contact": "Terbuka untuk kesempatan magang"
};

// Empat kartu angka. target = angka untuk counter animasi (null = teks biasa)
const STATS = [
 {
  "value": "IdeaBox",
  "target": null,
  "label": "PRD & roadmap MVP, Academya Arkavidia 11.0 (PM Path)"
 },
 {
  "value": "228.253",
  "target": 228253,
  "label": "fitur terstruktur dari 600.000+ data mentah"
 },
 {
  "value": "Best Project",
  "target": null,
  "label": "Award, Infinite Learning 2026"
 },
 {
  "value": "Semi-Finalist",
  "target": null,
  "label": "VBCC 2026 × BNI Ventures"
 }
];

// Skills & Tools (3 grup)
const SKILLS_SEED = [
 {"group": "Product & Project Management", "name": "Jira", "type": "tool", "icon": "jira"},
 {"group": "Product & Project Management", "name": "Figma", "type": "tool", "icon": "figma"},
 {"group": "Product & Project Management", "name": "FigJam", "type": "tool", "icon": "figma"},
 {"group": "Product & Project Management", "name": "PRD Writing"},
 {"group": "Product & Project Management", "name": "User Stories & Acceptance Criteria"},
 {"group": "Product & Project Management", "name": "MoSCoW Prioritization"},
 {"group": "Product & Project Management", "name": "Roadmap Planning"},
 {"group": "Product & Project Management", "name": "Backlog Management"},
 {"group": "Product & Project Management", "name": "Agile / Scrum"},
 {"group": "Product & Project Management", "name": "Product Metrics (North Star, AARRR)"},
 {"group": "Product & Project Management", "name": "Stakeholder Communication"},
 {"group": "Product & Project Management", "name": "Product Discovery"},
 {"group": "Product & Project Management", "name": "Information Architecture"},
 {"group": "Product & Project Management", "name": "Business Case"},
 {"group": "Product & Project Management", "name": "Storytelling"},
 {"group": "Data & Machine Learning", "name": "Python", "type": "tool", "icon": "python"},
 {"group": "Data & Machine Learning", "name": "Pandas", "type": "tool", "icon": "pandas"},
 {"group": "Data & Machine Learning", "name": "NumPy", "type": "tool", "icon": "numpy"},
 {"group": "Data & Machine Learning", "name": "Scikit-Learn", "type": "tool", "icon": "scikitlearn"},
 {"group": "Data & Machine Learning", "name": "TensorFlow", "type": "tool", "icon": "tensorflow"},
 {"group": "Data & Machine Learning", "name": "XGBoost", "type": "tool", "icon": null},
 {"group": "Data & Machine Learning", "name": "LightGBM", "type": "tool", "icon": null},
 {"group": "Data & Machine Learning", "name": "Google Colab", "type": "tool", "icon": "googlecolab"},
 {"group": "Data & Machine Learning", "name": "Machine Learning (Klasifikasi)"},
 {"group": "Data & Machine Learning", "name": "Evaluasi Model (ROC-AUC)"},
 {"group": "Data Engineering & MLOps", "name": "FastAPI", "type": "tool", "icon": "fastapi"},
 {"group": "Data Engineering & MLOps", "name": "Flask", "type": "tool", "icon": "flask"},
 {"group": "Data Engineering & MLOps", "name": "Docker", "type": "tool", "icon": "docker"},
 {"group": "Data Engineering & MLOps", "name": "Hugging Face Spaces", "type": "tool", "icon": "huggingface"},
 {"group": "Data Engineering & MLOps", "name": "Git", "type": "tool", "icon": "git"},
 {"group": "Data Engineering & MLOps", "name": "GitHub", "type": "tool", "icon": "github"},
 {"group": "Data Engineering & MLOps", "name": "ETL Pipeline"},
 {"group": "Data Engineering & MLOps", "name": "Feature Engineering"},
 {"group": "Data Engineering & MLOps", "name": "Drift Monitoring (KS-test, PSI)"},
 {"group": "Data Engineering & MLOps", "name": "Model Registry"},
 {"group": "Data Engineering & MLOps", "name": "REST API"}
];

// Projects (5 data). type: "project" | "competition"
const PROJECTS_SEED = [
 {"id":"p6","type":"project","title":"IdeaBox Telkom - Pengukuran Dampak Inovasi Pascaimplementasi","badge":"Academya Arkavidia 11.0","image":"assets/img/projects/project-06.jpg","alt":"Sorotan IdeaBox: 18 dari 72 ide memiliki laporan dampak, target 60% terverifikasi",
  "tags":["Product Management","PRD","Roadmap","Agile"],"date":"2026",
  "summary":"Studi kasus Path Project Product Manager: merancang MVP agar pengukuran dampak ide inovasi menjadi langkah wajib yang terjadwal dan terverifikasi.",
  "details":[{"label":"ROLE","value":"Product Manager, tim Kelompok 2"},{"label":"PERIODE","value":"Desember 2026"},{"label":"TOOLS","value":"Jira, PRD, MoSCoW, AARRR"}],"link":null,
  "sections": [
 {
  "heading": "Ringkasan",
  "blocks": [
   {
    "t": "p",
    "text": "Impact Loop adalah rancangan MVP agar setiap ide yang sudah diimplementasikan di IdeaBox memiliki rencana pengukuran, laporan dampak, dan verifikasi. Dikerjakan bersama tim sebagai studi kasus Path Project."
   }
  ]
 },
 {
  "heading": "Masalah",
  "blocks": [
   {
    "t": "ul",
    "items": [
     "6.000 ide masuk (Januari 2024 - November 2026) dan 72 sudah diimplementasikan",
     "Hanya 18 ide (25%) yang memiliki laporan dampak",
     "Tahap dari implementasi ke dampak terukur memiliki konversi terendah dan waktu tunggu terlama, yaitu 120 hari"
    ]
   }
  ]
 },
 {
  "heading": "Proses Tim",
  "blocks": [
   {
    "t": "ol",
    "items": [
     "Merumuskan persona dan problem statement: Innovation Manager membutuhkan data dampak yang seragam dan terverifikasi",
     "Menyusun PRD, user story, dan acceptance criteria",
     "Memprioritaskan kebutuhan dengan MoSCoW (7 kebutuhan Must)",
     "Menyusun roadmap tiga rilis dalam 16 minggu",
     "Memecah pekerjaan di Jira menjadi 4 epic, 10 user story, dan 37 task"
    ]
   }
  ]
 },
 {
  "heading": "Keputusan Produk",
  "blocks": [
   {
    "t": "ul",
    "items": [
     "MVP dibatasi pada laporan dampak pertama, sehingga laporan berkala ditunda",
     "Nilai terverifikasi dicatat terpisah dari nilai klaim agar angka tidak dibesar-besarkan",
     "Jumlah pengingat dibatasi agar tidak menambah beban pengguna"
    ]
   }
  ]
 },
 {
  "heading": "Eksekusi Agile (Simulasi di Jira)",
  "blocks": [
   {
    "t": "img",
    "src": "assets/img/projects/jira-board.jpg",
    "text": "Sprint board: pekerjaan dipantau melalui lima status, dari To Do sampai Done."
   },
   {
    "t": "img",
    "src": "assets/img/projects/jira-backlog.jpg",
    "text": "Sprint backlog: Sprint 1 berisi 13 work item untuk membangun alur inti."
   },
   {
    "t": "img",
    "src": "assets/img/projects/jira-timeline.jpg",
    "text": "Timeline: urutan sprint dan dependensi antarpekerjaan."
   },
   {
    "t": "img",
    "src": "assets/img/projects/jira-bug.jpg",
    "text": "Tiket bug simulasi: skenario, perilaku yang diharapkan, dan kriteria verifikasi."
   }
  ]
 },
 {
  "heading": "Target Keberhasilan",
  "blocks": [
   {
    "t": "ul",
    "items": [
     "Ide dengan dampak terverifikasi naik dari 25% menjadi 60%",
     "Median waktu sampai dampak pertama terukur turun dari 120 hari menjadi maksimal 90 hari"
    ]
   },
   {
    "t": "p",
    "text": "Angka di atas adalah target rancangan, belum hasil implementasi."
   }
  ]
 }
]},
 {
  "id": "p1",
  "type": "project",
  "title": "GluCare - AI-Powered Pre-Diabetes Monitoring App",
  "badge": "Best Product Award, Internship Project",
  "image": "assets/img/projects/project-01.jpg",
  "alt": "Gambar proyek: GluCare - AI-Powered Pre-Diabetes Monitoring App",
  "tags": [
   "Best Product",
   "AI/ML Application",
   "Healthcare AI"
  ],
  "date": "2026",
  "summary": "Aplikasi mobile berbasis AI untuk memantau kondisi pra-diabetes pengguna secara real-time menggunakan data klinis nyata. Sistem membangun pipeline inferensi otomatis yang membaca pola data dan menghasilkan status monitoring 90 hari tanpa intervensi manual.",
  "details": [
   {
    "label": "PROJECT",
    "value": "GluCare - 90-Day Smart Monitoring Data Pipeline"
   },
   {
    "label": "ROLE",
    "value": "Data Engineer, ML Engineer & ML Operations · Tim 90 Hari · Infinite Learning"
   },
   {
    "label": "TAGS",
    "value": "Massive Problem Project    Real Data    Data Engineering    ML Engineer    ML Operations    SHARPIC Dataset    HUPA Dataset"
   }
  ],
  "link": {
   "label": "glucare-chi.vercel.app",
   "url": "https://glucare-chi.vercel.app/"
  },
  "sections": [
   {
    "heading": "AI Pipeline - 4 Fase",
    "blocks": [
     {
      "t": "ol",
      "items": [
       "Fase 1 - Data Collection (Hari 1–30)",
       "Fase 2 - Early Warning AI (Hari 30)",
       "Fase 3 - Daily Tracking (Hari 31–89)",
       "Fase 4 - Final Evaluation (Hari 90)"
      ]
     }
    ]
   },
   {
    "heading": "Kontribusi Spesifik",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Merancang pipeline AI 4 fase end-to-end: dari data collection hingga evaluasi akhir berbasis data klinis nyata",
       "Membangun mesin inferensi mingguan yang membaca 6+ fitur (glucose mean, TIR/TAR/TBR, langkah, karbohidrat, completeness score) → output 4 status: Improving, Stable, Worsening, Insufficient Data",
       "Mengimplementasikan ETL pipeline lengkap: cleansing, deduplication, value clipping, dan feature aggregation per pasien mencakup fitur glucose, lifestyle (steps, sleep, carbs), adherence, serta korelasi personal antar variabel selama 90 hari",
       "Mempresentasikan hasil iterasi pipeline dalam Sprint Review kepada tim produk lintas fungsi setiap akhir sprint"
      ]
     }
    ]
   },
   {
    "heading": "Tech Stack",
    "blocks": [
     {
      "t": "p",
      "text": "Python · Scikit-Learn · TensorFlow · Pandas · NumPy · Google Colab · ETL Pipeline · MLOps",
      "em": false
     }
    ]
   },
   {
    "heading": "Impact & Hasil",
    "blocks": [
     {
      "t": "p",
      "text": "Pipeline AI berhasil mengklasifikasikan status akhir menggunakan 3 model (Logistic Regression, Random Forest, XGBoost) dengan validasi LOPO-CV metode yang dipilih karena dataset kecil agar setiap data real terpakai maksimal.",
      "em": false
     }
    ]
   }
  ],
  "userAdded": false
 },
 {
  "id": "p2",
  "type": "project",
  "title": "GluCare - AI-Powered Pre-Diabetes Risk Screening & 90-Day Smart Monitoring System (Internship Project)",
  "badge": "",
  "image": "assets/img/projects/project-02.jpg",
  "alt": "Gambar proyek: GluCare - AI-Powered Pre-Diabetes Risk Screening & 90-Day Smart Monitoring System (Internship Project)",
  "tags": [
   "ETL Pipeline",
   "Machine Learning",
   "Model Development"
  ],
  "date": "2026",
  "summary": "Merancang dan membangun sistem AI end-to-end untuk skrining risiko pra-diabetes dan pemantauan pasien selama 90 hari, mulai dari data pipeline hingga model machine learning. Sistem ini terdiri atas dua modul utama: Risk Screening (deteksi dini) dan Smart Monitoring (pemantauan lanjutan).",
  "details": [
   {
    "label": "PROJECT",
    "value": "GluCare (Internship Project)"
   },
   {
    "label": "ROLE",
    "value": "Data Engineer"
   }
  ],
  "link": {
   "label": "github.com/lutfianafiana5-bit/Application_GluCare_AI",
   "url": "https://github.com/lutfianafiana5-bit/Application_GluCare_AI"
  },
  "sections": [
   {
    "heading": "Modul 1: Risk Screening - Mode Klinis",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Membangun model klasifikasi 3 kelas (Normal, Pre-diabetes, Diabetes) dari 11 fitur numerik hasil laboratorium dan pemeriksaan fisik (glukosa puasa, BMI, lingkar pinggang, HDL, trigliserida, tekanan darah, dan lainnya)",
       "Membandingkan 4 algoritma (Logistic Regression, Random Forest, XGBoost, LightGBM). XGBoost memberikan hasil terbaik setelah tuning, dengan AUC-ROC 0.800 dan F1-Macro 0.601 pada 1.196 data uji",
       "Menentukan threshold khusus untuk kelas Pre-diabetes (recall 0.685), karena dalam konteks klinis false alarm lebih dapat diterima daripada pasien pra-diabetes yang tidak terdeteksi"
      ]
     }
    ]
   },
   {
    "heading": "Modul 2: Risk Screening - Mode Kuisioner",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Membuat model alternatif dengan 6 fitur kategorik non-invasif (kelompok umur, gender, kategori BMI, lingkar pinggang, riwayat hipertensi dan overweight) sehingga tidak memerlukan hasil laboratorium, terinspirasi dari pendekatan FINDRISC",
       "Logistic Regression dipilih sebagai model akhir dengan AUC-ROC 0.685, sedikit di bawah FINDRISC pada literatur (AUC 0.72–0.76), sehingga pendekatan tanpa laboratorium ini berpotensi untuk skrining awal",
       "Dapat digunakan sebagai pemeriksaan mandiri awal sebelum pengguna diarahkan ke pemeriksaan klinis"
      ]
     }
    ]
   },
   {
    "heading": "Modul 3: 90-Day Smart Monitoring",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Menggabungkan data wearable dan CGM dari 2 sumber data asli (SHARPIC, HUPA-UCM) dengan data sintetis yang telah dikalibrasi, sehingga total 96 pasien (16 asli, 80 sintetis) untuk melatih model prediksi tren",
       "Membangun model klasifikasi biner (Membaik vs Memburuk/Stagnan) yang diuji dengan Leave-One-Patient-Out Cross-Validation (LOPO-CV), sehingga model diuji pada pasien yang belum pernah dilihat, bukan dengan random split",
       "XGBoost yang telah di-tuning menjadi model akhir dengan Recall Memburuk 0.737 dan ROC-AUC 0.702. Recall menjadi prioritas karena pasien yang memburuk tetapi tidak terdeteksi berisiko besar"
      ]
     }
    ]
   },
   {
    "heading": "Overview Teknis",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Terdapat 3 pipeline modeling terpisah yang digabungkan dalam satu aplikasi, dengan alur yang sama: Problem Framing → Data Prep → Training → Evaluation → Hyperparameter Tuning → Model Saving",
       "Metrik evaluasi disesuaikan dengan konteks kesehatan: recall pada kelas berisiko lebih diutamakan daripada akurasi, karena pasien berisiko yang terlewat lebih fatal daripada false alarm",
       "Seluruh model dan metadata (fitur, label mapping, metrik) disimpan secara terstruktur dan siap diintegrasikan ke aplikasi atau API"
      ]
     }
    ]
   }
  ],
  "userAdded": false
 },
 {
  "id": "p3",
  "type": "project",
  "title": "SISTECH RISTEK Fasilkom UI - Chicago Crimes Risk Score Model Serving & Continual Learning API",
  "badge": "",
  "image": "assets/img/projects/project-03.jpg",
  "alt": "Gambar proyek: SISTECH RISTEK Fasilkom UI - Chicago Crimes Risk Score Model Serving & Continual Learning API",
  "tags": [
   "ML Operations",
   "ETL Pipeline",
   "Feature Engineering"
  ],
  "date": "2026",
  "summary": "Merancang dan membangun REST API untuk menyajikan model prediksi Risk Score beserta sistem continual learning, sebagai final project SISTECH 2026 (RISTEK Fasilkom UI) pada track Machine Learning Operations.",
  "details": [
   {
    "label": "PROJECT",
    "value": "SISTECH - MLOps by RISTEK Fasilkom UI"
   },
   {
    "label": "ROLE",
    "value": "ML & Operations"
   }
  ],
  "link": {
   "label": "github.com/lutfianafiana5-bit/RiskScore-API",
   "url": "https://github.com/lutfianafiana5-bit/RiskScore-API"
  },
  "sections": [
   {
    "heading": "Training Model & Perbandingan dengan Baseline",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Melatih model RandomForestRegressor untuk memprediksi Risk Score (0–100) dari 10 fitur ruang dan waktu (koordinat grid, encoding siklikal jam dan hari, serta agregat historis seperti jumlah kejahatan dan tingkat penangkapan)",
       "Model production memperoleh MAE 11.61 dan R² 0.273 pada data terbaru (sekitar 228 ribu baris, hingga April 2026), lebih baik daripada model awal dengan MAE 15.18"
      ]
     }
    ]
   },
   {
    "heading": "Continual Learning & Deteksi Drift",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Mensimulasikan 5 titik waktu data historis (2007 hingga 2026) untuk menguji apakah model masih relevan ketika pola kejahatan berubah",
       "Membangun deteksi drift menggunakan KS-test dan PSI (Population Stability Index), dengan threshold PSI 0.10 sebagai penentu perlunya retraining",
       "Dari 4 kesempatan retraining, hanya 1 model yang dipromosikan karena drift terdeteksi signifikan dan MAE membaik dari 17.80 menjadi 12.70, sedangkan 2 lainnya dilewati karena data belum banyak berubah. Seluruh keputusan dicatat sehingga riwayat model dapat ditelusuri"
      ]
     }
    ]
   },
   {
    "heading": "Model Versioning",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Membuat model registry sederhana yang menyimpan 3 versi model (v0, v1, production) beserta metadata (parameter, metrik, waktu pelatihan, serta alasan dipromosikan atau dilewati), sehingga riwayat model dapat ditelusuri tanpa membuka kode",
       "API dapat memilih versi model yang digunakan (?version=), sehingga ketiga generasi model dapat dibandingkan langsung melalui endpoint yang sama"
      ]
     }
    ]
   },
   {
    "heading": "Pengembangan REST API (FastAPI)",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Membuat endpoint GET /risk-score yang menerima koordinat dan waktu, menyusun fitur secara real-time, lalu mengembalikan estimasi Risk Score, level risiko (Low/Medium/High), dan disclaimer agar tidak disalahartikan",
       "Membuat fallback 3 tingkat agar hasil tetap konsisten: memakai data di lokasi tersebut (exact), jika tidak ada mencari data terdekat (nearest), dan jika tidak ada kejahatan di sekitarnya memberikan skor 0 (no_data)"
      ]
     }
    ]
   },
   {
    "heading": "Monitoring & Logging",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Setiap pemanggilan API dicatat otomatis (request id, fitur, dan latency) untuk keperluan audit dan pemantauan performa model",
       "Menyediakan endpoint monitoring untuk melihat distribusi risk score, kecepatan respons, dan pengecekan otomatis apakah model sudah usang dibandingkan data terbaru"
      ]
     }
    ]
   },
   {
    "heading": "Deployment",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Mengemas API, model, dan data dengan Docker agar mudah dijalankan tanpa setup manual",
       "Skema request dan response terdokumentasi otomatis melalui Swagger UI (/docs), sehingga tim front-end dapat langsung melakukan integrasi"
      ]
     }
    ]
   }
  ],
  "userAdded": false
 },
 {
  "id": "p4",
  "type": "project",
  "title": "GluCare - Product Discovery & Research for an AI-Powered Pre-Diabetes App (Internship Project)",
  "badge": "",
  "image": "assets/img/projects/project-04.jpg",
  "alt": "Gambar proyek: GluCare - Product Discovery & Research for an AI-Powered Pre-Diabetes App (Internship Project)",
  "tags": [
   "Product Discovery",
   "Information Architecture",
   "ML Ops",
   "Data Engineering"
  ],
  "date": "2026",
  "summary": "Menyusun product discovery dan information architecture GluCare, aplikasi kesehatan preventif berbasis AI untuk pra-diabetes: perumusan masalah, hierarki fitur, dan kerangka riset di Figma/FigJam.",
  "details": [
   {
    "label": "PROJECT",
    "value": "An AI-powered preventive health app that helps adults aged 20 -40 with pre-diabetes understand their risk and follow a measurable 90-day metabolic plan."
   },
   {
    "label": "ROLE",
    "value": "ML Ops & Data Engineer, Product Discovery Contributor"
   },
   {
    "label": "TOOLS",
    "value": "Figma, FigJam, Python, XGBoost, FastAPI/Flask, Hugging Face Spaces, Git/GitHub"
   }
  ],
  "link": {
   "label": "figma.com/board/qK4Q8Guxp5WBNgYW3FRn1S/Figjam-WMA-3",
   "url": "https://www.figma.com/board/qK4Q8Guxp5WBNgYW3FRn1S/Figjam-WMA-3?node-id=0-1&t=xJ6gF9iHSs3ip69V-1"
  },
  "sections": [
   {
    "heading": "Overview",
    "blocks": [
     {
      "t": "p",
      "text": "GluCare dibangun oleh NusaHealth Tech, sebuah tim lintas fungsi beranggotakan 13 orang, selama program Infinite Learning. Sistem ini merupakan sistem kesehatan preventif digital yang membantu orang berusia 20 - 40 tahun mendeteksi risiko pra-diabetes secara dini dan mengikuti intervensi terstruktur 90 hari sebelum berkembang menjadi diabetes tipe 2. Proyek ini memenangkan penghargaan Best Project Award (Proyek Kolaboratif Luar Biasa).",
      "em": false
     }
    ]
   },
   {
    "heading": "Permasalahan (Problem)",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Diabetes tipe 2 semakin berdampak pada orang dewasa usia produktif, namun kesadaran deteksi dini masih rendah karena anak muda merasa \"terlalu muda untuk berisiko.\"",
       "Panduan kesehatan yang ada bersifat umum dan kaku, tanpa target numerik yang jelas.",
       "Kompetitor seperti Halodoc, mySugr, dan Omada berfokus pada telekonsultasi atau pasien yang sudah didiagnosis, sehingga fase pra-diabetes kurang terlayani."
      ]
     }
    ]
   },
   {
    "heading": "Peran & Kontribusi Saya (My Role & Contributions)",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Membangun Product Discovery dan Information Architecture di Figma/FigJam: perumusan masalah (problem framing), hierarki fitur, dan kerangka riset.",
       "Berkontribusi dari tahap ideation dan analisis kebutuhan pengguna hingga rilis.",
       "Mengembangkan model klasifikasi risiko pasien (XGBoost) sebagai dasar intervensi berbasis data.",
       "Mendeklarasikan model sebagai REST API di Hugging Face Spaces bersama tim teknik."
      ]
     }
    ]
   },
   {
    "heading": "Proses",
    "blocks": [
     {
      "t": "ol",
      "items": [
       "Riset: Mengelompokkan 17 ide topik ke dalam 4 kategori dan memilih \"Sistem Pencegahan & Deteksi Dini\" karena masalahnya jelas, terukur, dan dapat diuji dalam 90 hari.",
       "Discovery: Persona pengguna, empathy maps, pemetaan pemangku kepentingan (stakeholder mapping), audit kompetitor (langsung dan semi-langsung), serta wawancara dengan penderita pra-diabetes.",
       "Definition: Tujuan riset, pernyataan masalah, konsep solusi, dan pengatur fitur, termasuk dua mode (berbasis kuesioner dan berbasis klinis) agar pengguna tanpa data lab tetap dapat memulai.",
       "Design: Perjalanan pengguna (user journey), user flow MVP, serta sitemap web dan seluler.",
       "Delivery: Model risiko, REST API, dan rilis."
      ]
     }
    ]
   },
   {
    "heading": "Fitur Utama (Key Features)",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Skor risiko AI dengan klasifikasi rendah / sedang / tinggi",
       "Strategi metabolik 90 hari: batas gula harian, target aktivitas mingguan, rekomendasi tidur",
       "Sinkronisasi obat & gaya hidup (misalnya untuk pengguna awal metformin)",
       "Dasbor progres dan re-evaluasi biomarker 90 hari"
      ]
     }
    ]
   },
   {
    "heading": "Hasil (Results)",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Melayani 96 pasien dalam program pemantauan 90 hari",
       "Model klasifikasi risiko: akurasi 68%, ROC-AUC 0.70",
       "Dideploy sebagai REST API langsung di Hugging Face Spaces",
       "Penghargaan Proyek Terbaik (Best Project Award), Infinite Learning 2026"
      ]
     }
    ]
   }
  ],
  "userAdded": false
 },
 {
  "id": "p5",
  "type": "competition",
  "title": "Wondr Usaha Hub - Digital Banking Ecosystem for MSMEs",
  "badge": "VBCC 2026 x BNI Ventures (Semi-Finalist)",
  "image": "assets/img/projects/project-05.jpg",
  "alt": "Gambar proyek: Wondr Usaha Hub - Digital Banking Ecosystem for MSMEs",
  "tags": [
   "Product Strategy",
   "Business Case Analysis",
   "Financial Modeling",
   "Risk Analysis"
  ],
  "date": "2026",
  "summary": "Wondr Usaha Hub adalah karya tim saya untuk Veteran Business Case Competition 2026 x BNI Ventures, kompetisi business case tingkat nasional yang diselenggarakan AIESEC in UPNVJ. Kami lolos ke babak Semi-Final dengan proposal untuk BNI, yang disusun dalam tim berdua (Tim SOLVA) bersama rekan dari Trisakti School of Insurance.",
  "details": [
   {
    "label": "PROJECT",
    "value": "End-to-end product strategy and business model that turns BNI from a payment receiver into the daily business bank for MSMEs, through an operating account, commerce loop, and supply-chain services."
   },
   {
    "label": "ROLE",
    "value": "Business Strategist & Product Lead (Team SOLVA, 2 members)"
   },
   {
    "label": "KOMPETISI",
    "value": "Veteran Business Case Competition 2026 x BNI Ventures · AIESEC in UPNVJ"
   },
   {
    "label": "HASIL",
    "value": "Semi-Finalist · Tim SOLVA (berdua, bersama rekan dari Trisakti School of Insurance)"
   }
  ],
  "link": null,
  "sections": [
   {
    "heading": "Tantangan",
    "blocks": [
     {
      "t": "p",
      "text": "Kredit BNI tumbuh 24,4% secara tahunan, tetapi pendapatan bunga bersih (NII) hanya tumbuh 14,2%, sementara biaya dana terus naik. BNI membutuhkan pendanaan yang lebih murah (CASA) dan lebih banyak pendapatan berbasis fee. BNI sebenarnya sudah punya asetnya (wondr dengan 15,1 juta pengguna, BNIdirect, 1,27 juta merchant dan agen, 2.000+ mitra Open API), tetapi semuanya belum terhubung menjadi satu pengalaman bagi pemilik UMKM.",
      "em": false
     }
    ]
   },
   {
    "heading": "Analisis Akar Masalah",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Dana keluar setelah settlement: hasil penjualan masuk ke BNI lalu pindah, sehingga BNI mendapat fee tetapi tidak mendapat saldonya.",
       "Alat yang terpecah: pemilik usaha memakai aplikasi terpisah untuk pembayaran, pembukuan, stok, dan asuransi.",
       "Data yang terputus: BNI melihat pembayar korporasi dan penerima UMKM secara terpisah, sehingga tidak bisa melihat arus kas dari ujung ke ujung."
      ]
     }
    ]
   },
   {
    "heading": "Solusi Kami",
    "blocks": [
     {
      "t": "p",
      "text": "Satu hub dengan tiga modul, terhubung ke mitra melalui Open API yang sesuai standar SNAP:",
      "em": false
     },
     {
      "t": "ol",
      "items": [
       "Business Operating Account: settlement otomatis, dashboard arus kas, integrasi pembukuan",
       "MSME Commerce & Loyalty Loop: transaksi berulang antara pengguna wondr dan merchant hub",
       "Supply-Chain & Embedded Services: pembiayaan modal kerja, mikro-asuransi, logistik"
      ]
     },
     {
      "t": "p",
      "text": "Yang baru: BNI dapat melihat sisi pembayar sekaligus penerima, sehingga bisa menilai kredit UMKM yang tidak terbaca oleh penilaian berbasis rekening koran.",
      "em": false
     }
    ]
   },
   {
    "heading": "Roadmap Implementasi (2027-2029)",
    "blocks": [
     {
      "t": "p",
      "text": "Tiga fase bertahap, dengan dana dicairkan hanya jika target tercapai:",
      "em": false
     },
     {
      "t": "ul",
      "items": [
       "Tahun 1: MVP di atas platform yang sudah ada, pilot di 2 wilayah, 40.000 UMKM",
       "Tahun 2: 10 wilayah, pembiayaan rantai pasok dan mikro-asuransi, 200.000 UMKM",
       "Tahun 3: nasional, 2 sektor industri, 500.000 UMKM",
       "Batas mutu: fraud < 0,05%, NPL hub < 3%"
      ]
     }
    ]
   },
   {
    "heading": "Target Perencanaan dan Model Keuangan (ilustratif)",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Target 2029: 500.000 UMKM, CASA Rp5 triliun, volume pembayaran Rp21 triliun",
       "Pendapatan bersih 3 tahun: Rp280 miliar; payback sekitar 37 bulan",
       "Risiko yang dimitigasi: regulasi (POJK 11/2022, UU PDP, SNAP/QRIS), adopsi, fraud, gangguan API mitra, kualitas kredit"
      ]
     },
     {
      "t": "p",
      "text": "Seluruh angka adalah asumsi perencanaan yang perlu divalidasi dengan data BNI, bukan proyeksi pasti.",
      "em": true
     }
    ]
   },
   {
    "heading": "Pelajaran Utama",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Proposal yang kuat menghubungkan aset yang sudah dimiliki perusahaan, bukan menciptakan sesuatu yang benar-benar baru.",
       "Terbuka soal asumsi dan risiko membuat business case lebih kredibel.",
       "Di babak Semi-Final, kualitas deck dan storytelling bobotnya sama dengan solusi itu sendiri, jadi saya belajar mengubah laporan panjang menjadi 8 slide dengan satu pesan per slide."
      ]
     }
    ]
   }
  ],
  "userAdded": false
 }
];

// Experience (timeline) dan Education
const EXPERIENCE_SEED = [
 {"id":"e0","period":"Des 2026 - Jan 2027","title":"Product Manager Career Path - Academya Arkavidia 11.0","org":"HMIF ITB - Arkavidia 11.0",
  "points":["Mempelajari product discovery, user story, PRD, roadmap & backlog, Agile, dan product metrics bersama praktisi industri","Path Project IdeaBox Telkom: bersama tim menyusun PRD, prioritas MoSCoW, roadmap, backlog Jira, dan metrik keberhasilan","Final Project lintas career path untuk membangun produk digital berbasis AI (sedang berlangsung)"]},
 {
  "period": "Jul - Agust 2026",
  "title": "SISTECH 2026 - Portfolio Program, Machine Learning & Operations Track",
  "org": "RISTEK Fasilkom UI · By RISTEK for Women · Southeast Asia",
  "points": [
   "Hands-On 1: EDA, feature engineering (temporal & spasial), dan pseudo-labeling Risk Score dari dataset Chicago Crimes",
   "Hands-On 2: baseline & regression modeling, evaluasi model, serta simulasi continual learning dengan drift detection & model versioning",
   "Final Project: membangun REST API (FastAPI) untuk serving model Risk Score end-to-end, lengkap dengan model registry, monitoring & logging, serta containerization (Docker) untuk deployment"
  ],
  "id": "e1"
 },
 {
  "period": "Jun - Agust 2026",
  "title": "Linear Models in Machine Learning: Fundamentals & Applications",
  "org": "DEX - Yandex · Talenta Digital (Digital Talent Academy) · Nasional",
  "points": [
   "Mempelajari fundamental linear models dan penerapannya dalam pipeline data & machine learning, termasuk preprocessing fitur dan persiapan data untuk model regresi/klasifikasi",
   "Bagian dari program Talenta Digital (Digital Talent Academy) tingkat nasional bekerja sama dengan DEX - Yandex"
  ],
  "id": "e2"
 },
 {
  "period": "Feb - Jun 2026",
  "title": "AI Development intern",
  "role": "Posisi: Data Engineer & ML Operations",
  "org": "PT Kinema Systrans Multimedia (Infinite Learning)",
  "points": [
   "Membangun Product Discovery dan Information Architecture di Figma/FigJam untuk NusaHealth Tech, mencakup perumusan masalah, hierarki fitur, dan kerangka riset.",
   "Berkontribusi pada GluCare, produk pemantauan pra-diabetes 90 hari untuk 96 pasien, mulai dari ideation dan analisis kebutuhan pengguna hingga rilis.",
   "Mengembangkan model klasifikasi risiko pasien (XGBoost, akurasi 68%, ROC-AUC 0,70) sebagai dasar intervensi berbasis data.",
   "Sebagai ML Ops & Data Engineer, mendeploy model sebagai REST API di Hugging Face Spaces bersama tim engineering; meraih Best Project Award (Proyek Kolaboratif Luar Biasa)."
  ],
  "id": "e3"
 }
];
const EDUCATION = { subtitle: "Mata kuliah relevan semester 1 - 5", groups: [
 {
  "group": "Data, Statistik & Analitik",
  "courses": [
   "Statistik 1",
   "Statistik II",
   "Logika Matematika",
   "Matrik dan Transformasi Linier",
   "Pengantar Sistem Basis Data 1",
   "Perancangan Basis Data II",
   "Kecerdasan Bisnis"
  ]
 },
 {
  "group": "Pemrograman & Rekayasa",
  "courses": [
   "Algoritma Pemrograman",
   "Algoritma dan Struktur Data",
   "Pemrograman Berorientasi Objek (Java 1)",
   "Pemrograman Berorientasi Objek II",
   "Rekayasa Perangkat Lunak",
   "Pemrograman Web 1",
   "Rekayasa Web"
  ]
 },
 {
  "group": "Produk, Bisnis & UX",
  "courses": [
   "Analisa Proses Bisnis",
   "Interaksi Manusia dan Komputer",
   "Manajemen Sains",
   "Customer Relationship Management",
   "Perencanaan Sumber Daya Perusahaan",
   "Pengantar Ekonomi, Manajemen & Bisnis",
   "Cyberpreneurship",
   "Kewirausahaan"
  ]
 }
] };

// Certifications (6 data)
const CERTS_SEED = [
 {
  "id": "c1",
  "title": "Internship Program Artificial Intelligence Development",
  "issuers": [
   "Infinite Learning"
  ],
  "status": "Completed",
  "period": "February 9 - June 30, 2026",
  "docLine": "CERTIFICATE OF INTERNSHIP · Number: 245/IL-INTERN/VI/2026",
  "text": [
   "For Completing: INTERNSHIP PROGRAM",
   "This certificate is awarded for the successful completion of the Internship Program on Artificial Intelligence Development at Infinite Learning, from February 2026 to June 2026."
  ],
  "signedBy": "Batam, June 30, 2026 · Ari Nugrahanto, B.ED, M.Sc (Program Director) · Nara Dewa (Director)",
  "image": "assets/img/certifications/cert-01.jpg",
  "alt": "Foto sertifikat Internship Program Artificial Intelligence Development",
  "userAdded": false
 },
 {
  "id": "c2",
  "title": "Best Project GluCare",
  "issuers": [
   "Infinite Learning"
  ],
  "status": "Completed",
  "period": "February 9 - June 30, 2026",
  "docLine": "CERTIFICATE · Number: 309/IL-PM/BEST-PROJECT/VI/2026",
  "text": [
   "Outstanding Collaborative Project Award: BEST PROJECT",
   "Awarded in recognition of outstanding contribution as a ML Engineer & ML Ops in the successful completion of the GLUCARE under the Artificial Intelligence Development, a collaborative project between the Website Development & UI/UX Design Program, the Android Mobile Development & UI/UX Design Program, and the Artificial Intelligence Development Program during the Program Mandiri at Infinite Learning, from February 2026 to June 2026."
  ],
  "signedBy": "Batam, June 30, 2026 · Ari Nugrahanto, B.ED, M.Sc (Program Director) · Nara Dewa (Director)",
  "image": "assets/img/certifications/cert-02.jpg",
  "alt": "Foto sertifikat Best Project GluCare",
  "userAdded": false
 },
 {
  "id": "c3",
  "title": "Mastery in Deep Learning - Nasional",
  "issuers": [
   "Talenta Digital (Digital Talent Academy)"
  ],
  "status": "Completed",
  "period": "February 24 - July 20, 2026",
  "docLine": "SERTIFIKAT PELATIHAN · 21212077840-326/DTA/BLSDM.Komdigi/2026",
  "text": [
   "telah menyelesaikan pelatihan Mastery in Deep Learning - Nasional, Digital Talent Academy, Digital Talent Scholarship 2026, yang diselenggarakan oleh Pusat Pengembangan Talenta Digital pada tanggal 24 Februari 2026 - 31 Desember 2026 selama 27 Jam Pelatihan."
  ],
  "signedBy": "Jakarta, 20 Juli 2026 · Ditandatangani secara elektronik oleh Kepala Badan Pengembangan SDM Komdigi, Bonifasius W. Pudjianto",
  "image": "assets/img/certifications/cert-03.jpg",
  "alt": "Foto sertifikat Mastery in Deep Learning - Nasional",
  "userAdded": false
 },
 {
  "id": "c4",
  "title": "Associate Data Scientist + Python - Nasional",
  "issuers": [
   "Talenta Digital (Digital Talent Academy)"
  ],
  "status": "Completed",
  "period": "February 24 - July 20, 2026",
  "docLine": "SERTIFIKAT PELATIHAN · 21211993840-8452/DTA/BLSDM.Komdigi/2026",
  "text": [
   "telah menyelesaikan pelatihan Associate Data Scientist + Python - Nasional, Digital Talent Academy, Digital Talent Scholarship 2026, yang diselenggarakan oleh Pusat Pengembangan Talenta Digital pada tanggal 9 Februari 2026 - 31 Desember 2026 selama 31 Jam Pelatihan."
  ],
  "signedBy": "Jakarta, 17 Juli 2026 · Ditandatangani secara elektronik oleh Kepala Badan Pengembangan SDM Komdigi, Bonifasius W. Pudjianto",
  "image": "assets/img/certifications/cert-04.jpg",
  "alt": "Foto sertifikat Associate Data Scientist + Python - Nasional",
  "userAdded": false
 },
 {
  "id": "c5",
  "title": "Sertifikat Partisipasi DATASCAPE 2026 - Data Mining",
  "issuers": [
   "HIMADS Telkom University"
  ],
  "status": "Completed",
  "period": "September 1 - October 31, 2026",
  "docLine": "SERTIFIKAT PARTISIPASI · 147.11/SRT-PST/PSDM/DATASCAPE/HIMADS/BPH/XI/2026",
  "text": [
   "Universitas Pamulang, sebagai anggota dari tim Shelytics. Atas partisipasinya dalam kompetisi DATASCAPE 2026, kategori Data Mining, yang diselenggarakan oleh Himpunan Mahasiswa Data Science Telkom University Bandung pada tanggal 1 September - 31 Oktober 2026."
  ],
  "signedBy": "Dr. Gamma Kosala, S.Si. (Kaprodi S-1 Data Science) · Nazhif Tahta ‘Aunillah (Ketua HIMADS 2026) · Muhammad Dzaki (Ketua Pelaksana DATASCAPE)",
  "image": "assets/img/certifications/cert-05.jpg",
  "alt": "Foto sertifikat Sertifikat Partisipasi DATASCAPE 2026 - Data Mining",
  "userAdded": false
 },
 {
  "id": "c6",
  "title": "Certificate of Appreciation - Semi-Finalist Veteran Business Case Competition 2026",
  "issuers": [
   "AIESEC in UPNVJ",
   "BNI Ventures"
  ],
  "status": "Completed",
  "period": "Oktober 1 – November 25 2026",
  "docLine": "CERTIFICATE OF APPRECIATION · 050/UPNVJ/BD/CER/XI/2026",
  "text": [
   "Proudly Present to: Lutfiana Putri Amalia",
   "As a Semi-Finalist of Veteran Business Case Competition 2026: Creating Sustainable Growth Through Ecosystem Partnership."
  ],
  "signedBy": "Dr. dr. Ria Maria Theresa, SpKJ.,MH (Wakil Rektor Bidang Kemahasiswaan, Kerja Sama, dan Sistem Informasi UPN \"Veteran\" Jakarta) · Almira Chaerunissa Putri (Local Committee President AIESEC in UPNVJ) · Kayla Zora Aletha (Organizing Committee President of Veteran Business Case Compitition)",
  "image": "assets/img/certifications/cert-06.jpg",
  "alt": "Foto sertifikat Certificate of Appreciation - Semi-Finalist Veteran Business Case Competition 2026",
  "userAdded": false
 }
];

// Organizations & Volunteering (10 data)
const ORGS_SEED = [
 {
  "id": "o1",
  "title": "Company Visit to DANA Indonesia: AI Case Study “Turning Data into Smarter Decisions”",
  "tags": [
   "Company Visit",
   "Case Study",
   "AI",
   "Fintech"
  ],
  "date": "August 7, 2026",
  "place": "Capital Place",
  "summary": "Saya mengikuti SxCollab × DANA, program kunjungan perusahaan dari StudentsxCEOs Jakarta. Kegiatannya mencakup sesi studi kasus tim tentang AI, tur kantor, dan diskusi dengan para profesional DANA. Tim saya (Group 7) mengerjakan Case 4: Turning Data into Smarter Decisions.",
  "blocks": [
   {
    "t": "p",
    "text": "Saya mengikuti SxCollab × DANA, program kunjungan perusahaan dari StudentsxCEOs Jakarta. Kegiatannya mencakup sesi studi kasus tim tentang AI, tur kantor, dan diskusi dengan para profesional DANA. Tim saya (Group 7) mengerjakan Case 4: Turning Data into Smarter Decisions."
   },
   {
    "t": "h",
    "text": "KASUS YANG DIBERIKAN"
   },
   {
    "t": "p",
    "text": "Sebuah perusahaan ritel dan e-commerce mengumpulkan data pelanggan dalam jumlah sangat besar setiap hari (ulasan, transaksi, percakapan layanan pelanggan, sebutan di media sosial, dan masukan dari aplikasi). Namun tim-timnya masih meninjau data secara manual, sehingga masalah pelanggan terdeteksi terlambat dan keputusan dibuat berdasarkan asumsi. Tantangannya: merancang solusi berbasis AI yang mengubah data pelanggan menjadi insight yang bisa ditindaklanjuti, agar keputusan bisnis lebih cepat dan lebih baik."
   },
   {
    "t": "h",
    "text": "PENDEKATAN TIM KAMI"
   },
   {
    "t": "ul",
    "items": [
     "Perumusan masalah: Dengan lebih dari 10.000 data, akar masalahnya adalah lambatnya identifikasi isu dari ulasan dan feedback, sulitnya menggali insight dari percakapan CS, keputusan yang berbasis asumsi, dan beban review manual.",
     "Pengumpulan data: Data dari berbagai sumber dipusatkan di penyimpanan cloud (Google Drive / SharePoint).",
     "Automated workflow: Satu tim, satu workflow, sehingga setiap tim mendapat alur insight yang sesuai kebutuhannya.",
     "Lapisan AI untuk perangkuman: AI merangkum data dan mengirim insight yang disesuaikan untuk tiap divisi: Product, Marketing, Customer Experience, dan Operations.",
     "Penyajian insight: Dashboard dan ringkasan lewat alat seperti Power BI dan Copilot, supaya insight mudah dibaca dan langsung bisa dipakai."
    ]
   },
   {
    "t": "h",
    "text": "RISIKO YANG KAMI PERTIMBANGKAN"
   },
   {
    "t": "ul",
    "items": [
     "Workflow tetap tanpa AI hasilnya dapat diprediksi (deterministik), sedangkan keluaran AI tidak selalu sama, sehingga ringkasan AI perlu divalidasi dan ditinjau manusia sebelum dipakai untuk keputusan.",
     "Data yang banyak tidak otomatis menghasilkan insight yang berguna, jadi pipeline harus menyaring dan memprioritaskan."
    ]
   },
   {
    "t": "h",
    "text": "PELAJARAN UTAMA"
   },
   {
    "t": "ul",
    "items": [
     "Dengan waktu yang sangat terbatas, struktur yang jelas (masalah → data → workflow → output → risiko) lebih penting daripada daftar ide yang panjang.",
     "Solusi AI yang baik dirancang berdasarkan keputusan yang dibutuhkan tiap tim, bukan berdasarkan teknologinya.",
     "Hal ini terhubung langsung dengan pengalaman ML Ops saya: data pipeline dan monitoring (seperti PSI drift monitoring yang saya bangun di SISTECH) yang membuat insight dari AI bisa dipercaya."
    ]
   }
  ],
  "image": "assets/img/organizations/org-01.jpg",
  "alt": "Foto kegiatan Company Visit to DANA Indonesia: AI Case Study “Turning Data into Smarter Decisions”"
 },
 {
  "id": "o2",
  "title": "Company Visit to Mekari: Career Talk on Product Management in SaaS",
  "tags": [
   "Company Visit",
   "Product Management",
   "SaaS"
  ],
  "date": "August 7, 2026",
  "place": "",
  "summary": "Sebagai bagian dari jalur ML Operations di SISTECH oleh RISTEK Fasilkom UI, saya mengikuti kunjungan perusahaan ke Mekari, sebuah perusahaan SaaS. Sesi tersebut menampilkan gelar wicara mengenai manajemen produk dan pertumbuhan karier bertajuk “Tips Karier untuk Perempuan di SaaS.”",
  "blocks": [
   {
    "t": "p",
    "text": "Sebagai bagian dari jalur ML Operations di SISTECH oleh RISTEK Fasilkom UI, saya mengikuti kunjungan perusahaan ke Mekari, sebuah perusahaan SaaS. Sesi tersebut menampilkan gelar wicara mengenai manajemen produk dan pertumbuhan karier bertajuk “Tips Karier untuk Perempuan di SaaS.”"
   },
   {
    "t": "h",
    "text": "POIN UTAMA (KEY TAKEAWAYS)"
   },
   {
    "t": "ul",
    "items": [
     "Kepemilikan dan dampak lebih penting daripada sekadar keterampilan. Mahir dalam bidang teknis adalah dasar; bertanggung jawab penuh atas hasil akhir adalah hal yang mendorong kemajuan karier.",
     "Pertajam pemecahan masalah, bukan hanya alat (tools). Kerangka kerja selalu berubah, tetapi kemampuan mengurai masalah yang rumit akan bertahan selamanya.",
     "Selesaikan masalah dulu, rasakan belakangan. Di bawah tekanan, pusatkan energi pada tindakan berikutnya, karena perasaan bisa menunggu selama lima menit."
    ]
   },
   {
    "t": "h",
    "text": "REFLEKSI: BAGAIMANA INI TERHUBUNG DENGAN PEKERJAAN SAYA"
   },
   {
    "t": "ul",
    "items": [
     "Kepemilikan (Ownership): Pada proyek GluCare, saya tidak berhenti pada pembuatan model risiko. Saya mendeploy-nya sebagai REST API agar benar-benar dapat digunakan, yang merupakan wujud nyata dari pola pikir \"bertanggung jawab atas hasil akhir.\"",
     "Pemecahan masalah di atas alat: Di SISTECH, saya mengubah lebih dari 600.000 data mentah menjadi 228.253 fitur terstruktur. Penggunaan alat (Python, pemantauan drift) menjadi tidak terlalu penting dibandingkan kemampuan mengurai masalah data yang rumit menjadi langkah-langkah yang jelas.",
     "Pola pikir produk di ML Ops: Kunjungan ini menunjukkan kepada saya bagaimana manajer produk dan tim teknis bekerja sama di perusahaan SaaS, yang merupakan jembatan yang ingin saya bangun antara ML Ops dan Product Management."
    ]
   },
   {
    "t": "h",
    "text": "HAL YANG INGIN SAYA TERAPKAN SELANJUTNYA"
   },
   {
    "t": "ul",
    "items": [
     "Membingkai setiap proyek berdasarkan hasil (outcome) yang harus dicapai, bukan sekadar daftar tugas (task list).",
     "Berlatih mengurai masalah yang ambigu menjadi langkah-langkah kecil yang dapat diuji."
    ]
   }
  ],
  "image": "assets/img/organizations/org-02.jpg",
  "alt": "Foto kegiatan Company Visit to Mekari: Career Talk on Product Management in SaaS"
 },
 {
  "id": "o3",
  "title": "YOTers Serang - School Care Education",
  "tags": [
   "Event Organizer",
   "Media Relations",
   "Communication"
  ],
  "date": "May 22, 2026",
  "place": "",
  "summary": "Program edukasi YOTers Serang di SDN Banjar Agung 04, membangun generasi peduli melalui edukasi keuangan dan kesehatan bagi siswa.",
  "blocks": [
   {
    "t": "p",
    "text": "Program edukasi YOTers Serang di SDN Banjar Agung 04, membangun generasi peduli melalui edukasi keuangan dan kesehatan bagi siswa."
   },
   {
    "t": "ul",
    "items": [
     "Bertugas di Divisi Humas",
     "Mencari dan mengelola relasi media partner berhasil acquire 3 media partner",
     "Mencari dan menghubungi sekolah yang dijadikan tempat pelaksanaan acara (SDN Banjar Agung 04)"
    ]
   }
  ],
  "image": "assets/img/organizations/org-03.jpg",
  "alt": "Foto kegiatan YOTers Serang - School Care Education"
 },
 {
  "id": "o4",
  "title": "YOTers Serang - YOT Share Panti Toriqul Jannah",
  "tags": [
   "Volunteer",
   "Event Organizer",
   "Leadership"
  ],
  "date": "March 13, 2026",
  "place": "",
  "summary": "Berbagi bersama adik-adik di Panti Asuhan Toriqul Jannah bersama YOTers Serang.",
  "blocks": [
   {
    "t": "p",
    "text": "Berbagi bersama adik-adik di Panti Asuhan Toriqul Jannah bersama YOTers Serang."
   },
   {
    "t": "ul",
    "items": [
     "Bertugas di Divisi Acara - menyusun rundown acara secara penuh",
     "Berperan sebagai moderator sesi games interaktif bersama anak-anak",
     "Bagian dari gerakan kepedulian dan berbagi YOTers Serang untuk komunitas sekitar"
    ]
   }
  ],
  "image": "assets/img/organizations/org-04.jpg",
  "alt": "Foto kegiatan YOTers Serang - YOT Share Panti Toriqul Jannah"
 },
 {
  "id": "o5",
  "title": "Panitia Seminar Kampus Tingkat Nasional - SENSASI Vol. 4",
  "tags": [
   "Committee",
   "Event Organizer",
   "Responsibility"
  ],
  "date": "December 13, 2025",
  "place": "",
  "summary": "Aktif sebagai Panitia Seminar Kampus Tingkat Nasional SENSASI Vol. 4 & Diseminasi PKM: \"Unlocking Digital Potential: Big Data and AI as the Core of Smart Transformation\"",
  "blocks": [
   {
    "t": "p",
    "text": "Aktif sebagai Panitia Seminar Kampus Tingkat Nasional SENSASI Vol. 4 & Diseminasi PKM: \"Unlocking Digital Potential: Big Data and AI as the Core of Smart Transformation\""
   },
   {
    "t": "ul",
    "items": [
     "Berkontribusi di divisi Keamanan dan Operasional, dari persiapan hingga pelaksanaan",
     "Seminar dihadiri 1.000+ peserta dari berbagai institusi"
    ]
   }
  ],
  "image": "assets/img/organizations/org-05.jpg",
  "alt": "Foto kegiatan Panitia Seminar Kampus Tingkat Nasional - SENSASI Vol. 4"
 },
 {
  "id": "o6",
  "title": "YOT Leaders' Company Visit - Pegadaian",
  "tags": [
   "Company Visit",
   "Financial Literacy",
   "Curiosity"
  ],
  "date": "September 18, 2025",
  "place": "",
  "summary": "Mengikuti program Company Visit Young On Top ke kantor Pegadaian bersama YOT Leaders.",
  "blocks": [
   {
    "t": "p",
    "text": "Mengikuti program Company Visit Young On Top ke kantor Pegadaian bersama YOT Leaders."
   },
   {
    "t": "ul",
    "items": [
     "Belajar langsung mengenai inovasi dan literasi keuangan yang dijalankan oleh Pegadaian",
     "Mendapat wawasan baru tentang peran Pegadaian yang jauh lebih modern dari yang dikenal sebelumnya",
     "Sesi sharing dan diskusi langsung dengan pihak Pegadaian"
    ]
   }
  ],
  "image": "assets/img/organizations/org-06.jpg",
  "alt": "Foto kegiatan YOT Leaders' Company Visit - Pegadaian"
 },
 {
  "id": "o7",
  "title": "Garuda Hacks 6.0 - Logistics Committee",
  "tags": [
   "Volunteer",
   "Committee",
   "Teamwork"
  ],
  "date": "July 24 → July 26, 2025",
  "place": "",
  "summary": "Berperan sebagai Volunteer Committee Member di Garuda Hacks HackTown 2025.",
  "blocks": [
   {
    "t": "p",
    "text": "Berperan sebagai Volunteer Committee Member di Garuda Hacks HackTown 2025."
   },
   {
    "t": "ul",
    "items": [
     "Mendukung koordinasi peserta dan kegiatan workshop di track teknis maupun non-teknis",
     "Membantu operasional acara, participant engagement, dan koordinasi logistik untuk memastikan pengalaman belajar yang positif bagi 500+ peserta",
     "Berkolaborasi dengan tim yang beragam dalam lingkungan kerja yang serba cepat (fast-paced), sambil mendorong semangat inovasi, pembelajaran teknologi, dan keterlibatan komunitas di antara talenta tech muda"
    ]
   }
  ],
  "image": "assets/img/organizations/org-07.jpg",
  "alt": "Foto kegiatan Garuda Hacks 6.0 - Logistics Committee"
 },
 {
  "id": "o8",
  "title": "YOT Leaders' Company Visit - BRI",
  "tags": [
   "Company Visit",
   "Career Development",
   "Critical Thinking"
  ],
  "date": "May 21, 2025",
  "place": "",
  "summary": "Program Company Visit Young On Top ke Gedung BRI, Sudirman, Jakarta bersama YOT Leaders.",
  "blocks": [
   {
    "t": "p",
    "text": "Program Company Visit Young On Top ke Gedung BRI, Sudirman, Jakarta bersama YOT Leaders."
   },
   {
    "t": "ul",
    "items": [
     "Sesi sharing dari Direktur BRI mengenai budaya kerja dan operasional perusahaan",
     "Mendapatkan gambaran langsung mengenai budaya kerja dan operasional perusahaan BUMN",
     "Bagian dari program eksklusif untuk YOT Leaders dalam pengembangan wawasan karier"
    ]
   }
  ],
  "image": "assets/img/organizations/org-08.jpg",
  "alt": "Foto kegiatan YOT Leaders' Company Visit - BRI"
 },
 {
  "id": "o9",
  "title": "YOTers Serang - YOT Mengajar 2025",
  "tags": [
   "Volunteer",
   "Education",
   "Public Speaking"
  ],
  "date": "April 10, 2025",
  "place": "",
  "summary": "Berpartisipasi sebagai pengajar dalam program YOT Mengajar 2025 bersama YOTers Serang, mengajar 20+ siswa kelas 2 di SDN Cipocok Jaya 1 (10 April 2025).",
  "blocks": [
   {
    "t": "p",
    "text": "Berpartisipasi sebagai pengajar dalam program YOT Mengajar 2025 bersama YOTers Serang, mengajar 20+ siswa kelas 2 di SDN Cipocok Jaya 1 (10 April 2025)."
   },
   {
    "t": "ul",
    "items": [
     "Membawakan materi tentang pentingnya menjaga lingkungan dari ancaman sampah",
     "Mengajarkan cara mendaur ulang sampah menjadi barang yang bermanfaat dan bisa digunakan kembali",
     "Berinteraksi langsung dengan adik-adik siswa untuk membangun kesadaran lingkungan sejak dini",
     "Bagian dari campaign #YOTUntukIndonesia #MudaSukses"
    ]
   }
  ],
  "image": "assets/img/organizations/org-09.jpg",
  "alt": "Foto kegiatan YOTers Serang - YOT Mengajar 2025"
 },
 {
  "id": "o10",
  "title": "BRI UMKM EXPO(RT) 2025 & Demo Day Pengusaha Muda BRILiaN 2024",
  "tags": [
   "Event",
   "Entrepreneurship",
   "Networking"
  ],
  "date": "January 30 → February 2, 2025",
  "place": "",
  "summary": "Berpartisipasi dalam rangkaian acara Young On Top × Bank BRI:",
  "blocks": [
   {
    "t": "p",
    "text": "Berpartisipasi dalam rangkaian acara Young On Top × Bank BRI:"
   },
   {
    "t": "p",
    "text": "1. Demo Day & Awarding - Pengusaha Muda BRILiaN 2024 (1 Feb 2025, ICE BSD City). Menghadiri acara puncak program inkubasi UMKM hasil kolaborasi Young On Top dan Bank BRI, sebagai bagian dari Divisi Entrepreneurship Young On Top Jabodetabek."
   },
   {
    "t": "p",
    "text": "2. BRI UMKM EXPO(RT) 2025 (30 Jan - 2 Feb 2025, ICE BSD City). Menyaksikan sesi final presentasi 10 UMKM terpilih di hadapan dewan juri, dari total 1.000 UMKM berkualitas ekspor yang berpartisipasi."
   },
   {
    "t": "ul",
    "items": [
     "Belajar langsung dari studi kasus bisnis UKM binaan Pengusaha Muda BRILiaN 2024",
     "Networking dengan pelaku UMKM dan pihak BRI",
     "Mengamati proses seleksi & penilaian UMKM berkualitas ekspor",
     "Bagian dari campaign #MudaSukses #PengusahaMudaBRILiaN2024 #YOTUntukIndonesia"
    ]
   }
  ],
  "image": "assets/img/organizations/org-10.jpg",
  "alt": "Foto kegiatan BRI UMKM EXPO(RT) 2025 & Demo Day Pengusaha Muda BRILiaN 2024"
 }
];

// Kontak: label (teks tampil) dan url (tujuan) dipisah
const CONTACTS = [
 {
  "icon": "fa-solid fa-envelope",
  "label": "lutfianaputri261@gmail.com",
  "url": "mailto:lutfianaputri261@gmail.com",
  "aria": "Kirim email ke Lutfiana Putri",
  "external": false,
  "type": "email"
 },
 {
  "icon": "fa-brands fa-linkedin",
  "label": "Lutfiana Putri",
  "url": "https://www.linkedin.com/in/lutfiana-putri-si/",
  "aria": "Buka LinkedIn Lutfiana Putri",
  "external": true,
  "type": "link"
 },
 {
  "icon": "fa-brands fa-github",
  "label": "lutfianafiana5-bit",
  "url": "https://github.com/lutfianafiana5-bit",
  "aria": "Buka GitHub lutfianafiana5-bit",
  "external": true,
  "type": "link"
 }
];

