// ========== DARK MODE ==========
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const current = body.getAttribute('data-theme');
  const newTheme = current === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
});

const pertemuanData = [
  {
    id: 1,
    title: "Fundamental Machine Learning & Deteksi Objek dengan YOLOv8",
    week: "Minggu 1",
    topics: [
      "Definisi Machine Learning",
      "Evolusi YOLO (v1–v8)",
      "Prinsip kerja single-stage detector",
      "Anchor-free vs Anchor-based",
      "Metrik real-time detection"
    ],
    content: `
      <h2>Pertemuan 1: Fundamental Machine Learning & YOLOv8</h2>

      <h3>1. Pengantar Machine Learning</h3>
      <p><b>Machine Learning (ML)</b> adalah cabang AI yang memungkinkan sistem belajar dari data tanpa diprogram secara eksplisit. ML berfokus pada pengenalan pola dan pengambilan keputusan berbasis data.</p>
      <p>ML memiliki 3 pendekatan utama:</p>
      <ul>
        <li><b>Supervised Learning</b> → belajar dari data berlabel (misal deteksi objek)</li>
        <li><b>Unsupervised Learning</b> → belajar dari data tanpa label (clustering, anomaly detection)</li>
        <li><b>Reinforcement Learning</b> → belajar dengan sistem reward-punishment</li>
      </ul>

      <h3>2. Evolusi YOLO</h3>
      <p>YOLO (<i>You Only Look Once</i>) diperkenalkan oleh Joseph Redmon sebagai pendekatan baru deteksi objek real-time.</p>
      <table border="1" cellpadding="6">
        <tr><th>Versi</th><th>Tahun</th><th>Inovasi Utama</th></tr>
        <tr><td>YOLOv1</td><td>2016</td><td>Single-grid detection, cepat tapi kurang akurat</td></tr>
        <tr><td>YOLOv2</td><td>2017</td><td>Anchor box, batch norm, multi-scale training</td></tr>
        <tr><td>YOLOv3</td><td>2018</td><td>Feature Pyramid Network (FPN), 3-scale detection</td></tr>
        <tr><td>YOLOv4</td><td>2020</td><td>Mosaic augmentation, optimasi backbone CSPDarknet</td></tr>
        <tr><td>YOLOv5</td><td>2021</td><td>Framework PyTorch, deployment friendly</td></tr>
        <tr><td>YOLOv6</td><td>2022</td><td>Efficient backbone, industrial real-time improvement</td></tr>
        <tr><td>YOLOv7</td><td>2022</td><td>Trainable bag-of-freebies, akurasi meningkat</td></tr>
        <tr><td>YOLOv8</td><td>2023</td><td>Anchor-free detector, multi-task head, lebih efisien</td></tr>
      </table>

      <h3>3. Cara Kerja YOLO sebagai Single-Stage Detector</h3>
      <p>Berbeda dengan model 2-stage (misal Faster R-CNN yang memisahkan region proposal dan klasifikasi), YOLO langsung memprediksi:</p>
      <ul>
        <li>Bounding Box</li>
        <li>Class probability</li>
        <li>Object confidence</li>
      </ul>
      <p>Kecepatan YOLO diukur dengan <b>FPS (Frame Per Second)</b> dan akurasinya dengan <b>mAP (mean Average Precision)</b>.</p>

      <h3>4. Perbedaan Anchor-Based vs Anchor-Free</h3>
      <ul>
        <li><b>Anchor-based</b> → menggunakan kotak referensi awal (prior box)</li>
        <li><b>Anchor-free</b> → langsung memprediksi titik tengah objek tanpa prior box</li>
      </ul>
      <p>YOLOv8 menggunakan <b>anchor-free</b> sehingga lebih fleksibel mendeteksi objek berbagai ukuran dan lebih stabil saat training.</p>

      <h3>5. Kesalahan Umum dalam Object Detection</h3>
      <div class="warning-box">
        <ul>
          <li>Dataset imbalance (kelas tidak seimbang)</li>
          <li>Label bounding box tidak presisi</li>
          <li>Gambar terlalu kecil / resolusi buram</li>
          <li>Augmentasi tidak mencerminkan kondisi real</li>
        </ul>
      </div>

      <h3>6. Mini Latihan Kelas</h3>
      <p>Coba jawab pertanyaan ini:</p>
      <ol>
        <li>Mengapa model single-stage lebih cepat dari two-stage?</li>
        <li>Apa keuntungan anchor-free bagi dataset custom?</li>
        <li>Sebutkan 2 metrik utama untuk menilai model YOLO!</li>
      </ol>

      <h3>7. Rangkuman</h3>
      <div class="info-box">
        <p>✔ YOLOv8 adalah model real-time terbaru berbasis anchor-free</p>
        <p>✔ Termasuk kategori supervised learning</p>
        <p>✔ Single-stage detector → cepat, deployment friendly</p>
        <p>✔ Evaluasi model: FPS & mAP</p>
      </div>
    `
  },
  {
    id: 2,
    title: "Setup Lingkungan, Akselerasi GPU, & Workflow Inferensi",
    week: "Minggu 2",
    topics: [
      "Instalasi Ultralytics",
      "CUDA, cuDNN, Driver GPU",
      "Verifikasi device training",
      "Inference pipeline YOLOv8",
      "Efisiensi penggunaan Colab"
    ],
    content: `
      <h2>Pertemuan 2: Setup Lingkungan Kerja & Inferensi YOLOv8</h2>

      <h3>1. Instalasi Ultralytics</h3>
      <p>Ultralytics menyediakan package YOLO yang kompatibel dengan Python, CLI, dan environment seperti Google Colab.</p>
      <div class="code-block">pip install ultralytics</div>

      <h3>2. Pentingnya GPU dalam Deep Learning</h3>
      <p>Deep Learning membutuhkan komputasi paralel yang besar, terutama saat training CNN untuk deteksi objek. GPU membantu mempercepat operasi matriks, konvolusi, dan backpropagation.</p>

      <h3>3. Komponen GPU Acceleration</h3>
      <ul>
        <li><b>Driver GPU</b> → interface hardware ke sistem</li>
        <li><b>CUDA</b> → API komputasi paralel dari NVIDIA</li>
        <li><b>cuDNN</b> → library optimasi neural network</li>
      </ul>

      <h3>4. Verifikasi Device</h3>
      <p>Sebelum training, pastikan model mendeteksi GPU. YOLO otomatis memilih device terbaik jika tersedia.</p>

      <h3>5. Pipeline Inferensi YOLO</h3>
      <p>Proses inference YOLOv8:</p>
      <ol>
        <li>Load model (.pt)</li>
        <li>Pre-processing gambar</li>
        <li>Forward pass ke model</li>
        <li>Post-processing: NMS, confidence filtering</li>
        <li>Output: bounding box, class, score</li>
      </ol>

      <h3>6. Contoh Inferensi Dasar</h3>
      <pre>
from ultralytics import YOLO
model = YOLO("yolov8n.pt")
results = model("bus.jpg")
results[0].show()
      </pre>

      <h3>7. Best Practice Saat Menggunakan Colab</h3>
      <div class="info-box">
        <ul>
          <li>Gunakan versi model <b>nano/small</b> untuk testing cepat</li>
          <li>Gunakan <b>imgsz kecil</b> jika GPU terbatas</li>
          <li>Pastikan runtime menggunakan <b>T4 / L4 / A100</b> jika tersedia</li>
          <li>Simpan model terbaik ke Drive agar tidak hilang</li>
        </ul>
      </div>

      <h3>8. Error yang Sering Terjadi</h3>
      <div class="warning-box">
        <ul>
          <li>Model berjalan di CPU karena CUDA tidak terbaca</li>
          <li>Versi PyTorch tidak kompatibel dengan CUDA</li>
          <li>RAM GPU tidak cukup untuk batch size besar</li>
        </ul>
      </div>

      <h3>9. Tugas Praktik</h3>
      <p>1) Jalankan inference dengan model <code>yolov8n.pt</code> dan gambar bebas, lalu screenshot hasilnya.</p>
      <p>2) Tulis analisis singkat: apakah objek terdeteksi benar? confidence-nya tinggi/rendah? mengapa?</p>

      <h3>10. Rangkuman</h3>
      <div class="info-box">
        <p>✔ YOLO otomatis memilih GPU jika tersedia</p>
        <p>✔ Inference melalui 5 tahap utama</p>
        <p>✔ Model nano = paling ringan untuk testing</p>
      </div>
    `
  },
  {
    id: 3,
    title: "Dataset Engineering, Format Label, & Manajemen Anotasi",
    week: "Minggu 3",
    topics: [
      "Format Label YOLO (.txt)",
      "Normalisasi koordinat",
      "Tools anotasi",
      "Quality control label",
      "Augmentasi dataset"
    ],
    content: `
      <h2>Pertemuan 3: Dataset Engineering & Anotasi YOLO</h2>

      <h3>1. Format Label YOLO</h3>
      <p>YOLO menggunakan anotasi <b>per-gambar</b> dalam file .txt dengan format:</p>
      <p><code>class_id center_x center_y width height</code> (dinormalisasi 0–1)</p>

      <h3>2. Normalisasi Koordinat</h3>
      <p>Jika ukuran gambar 1920×1080 dan bounding box memiliki nilai pixel:</p>
      <ul>
        <li>x = 960, y = 540, w = 300, h = 400</li>
      </ul>
      <p>Maka hasil normalisasinya:</p>
      <ul>
        <li>center_x = 960/1920 = 0.5</li>
        <li>center_y = 540/1080 = 0.5</li>
        <li>width = 300/1920 ≈ 0.156</li>
        <li>height = 400/1080 ≈ 0.370</li>
      </ul>

      <h3>3. Tools Anotasi yang Populer</h3>
      <table border="1" cellpadding="6">
        <tr><th>Tool</th><th>Output</th><th>Kelebihan</th></tr>
        <tr><td>LabelImg</td><td>YOLO, VOC</td><td>Offline, ringan, manual labeling</td></tr>
        <tr><td>Roboflow</td><td>YOLO, COCO, TF</td><td>Auto-augment, deployment API, versi dataset</td></tr>
        <tr><td>CVAT</td><td>Multi-format</td><td>Kolaboratif, annotation team</td></tr>
      </table>

      <h3>4. Struktur Folder Dataset Ideal</h3>
      <pre>
dataset/
├── images/train/
├── images/val/
├── labels/train/
└── labels/val/
      </pre>

      <h3>5. Quality Control Label</h3>
      <p>Pastikan label:</p>
      <ul>
        <li>Presisi (tidak meleset dari objek)</li>
        <li>Konsisten antar gambar</li>
        <li>Tidak ada duplikasi box berlebihan</li>
        <li>Kelas objek benar</li>
      </ul>

      <h3>6. Augmentasi Dataset</h3>
      <p>Augmentasi penting untuk membuat model robust terhadap kondisi real, misal:</p>
      <ul>
        <li>Perubahan cahaya (brightness ±30%)</li>
        <li>Blur, noise, rotasi, flip</li>
        <li>Mosaic & mixup (bawaan YOLOv8)</li>
      </ul>

      <h3>7. Latihan</h3>
      <p>Download 5 gambar objek helm & 5 gambar rompi, buat anotasinya dengan format YOLO, lalu simpan sesuai struktur folder.</p>

      <h3>8. Kesalahan yang Harus Dihindari</h3>
      <div class="warning-box">
        <ul>
          <li>Tidak menormalisasi label saat membuat sendiri</li>
          <li>Folder train/val bercampur</li>
          <li>Label tidak sesuai ukuran gambar asli</li>
        </ul>
      </div>

      <h3>9. Rangkuman</h3>
      <div class="info-box">
        <p>✔ Label YOLO harus dinormalisasi 0–1</p>
        <p>✔ Kualitas label menentukan batas performa model</p>
        <p>✔ Augmentasi membuat model lebih siap deploy</p>
      </div>
    `
  },
  {
    id: 4,
    title: "Training, Hyperparameter Tuning, & Monitoring Model",
    week: "Minggu 4",
    topics: [
      "Training via CLI & Python",
      "Hyperparameter tuning",
      "Monitoring mAP, loss, precision",
      "Analisis output training"
    ],
    content: `
      <h2>Pertemuan 4: Training & Hyperparameter Tuning</h2>

      <h3>1. Training Model</h3>
      <p>YOLOv8 mendukung training via CLI:</p>
      <div class="code-block">yolo detect train data=dataset.yaml model=yolov8n.pt epochs=100 imgsz=640</div>

      <p>Atau via Python script:</p>
      <pre>
from ultralytics import YOLO
model = YOLO("yolov8n.pt")
model.train(data="dataset.yaml", epochs=100, imgsz=640)
      </pre>

      <h3>2. Hyperparameter Penting</h3>
      <table border="1" cellpadding="6">
        <tr><th>Parameter</th><th>Fungsi</th><th>Rekomendasi</th></tr>
        <tr><td>epochs</td><td>Jumlah iterasi training</td><td>50–300</td></tr>
        <tr><td>imgsz</td><td>Resolusi input model</td><td>640 default</td></tr>
        <tr><td>batch</td><td>Jumlah gambar per step</td><td>4–32 (tergantung GPU)</td></tr>
        <tr><td>lr0</td><td>Learning rate awal</td><td>0.01 default</td></tr>
        <tr><td>optimizer</td><td>Algoritma update bobot</td><td>SGD / AdamW</td></tr>
      </table>

      <h3>3. Metrik yang Harus Dipantau</h3>
      <ul>
        <li><b>Loss</b> → turun stabil menandakan model belajar</li>
        <li><b>Precision</b> → seberapa banyak prediksi yang benar</li>
        <li><b>Recall</b> → seberapa banyak objek yang berhasil ditemukan</li>
        <li><b>mAP50 & mAP50-95</b> → metrik utama deteksi objek</li>
      </ul>

      <h3>4. Output Hasil Training</h3>
      <p>Bobot terbaik disimpan di:</p>
      <p><code>runs/detect/train/weights/best.pt</code></p>

      <h3>5. Tips Tuning Model</h3>
      <div class="info-box">
        <ul>
          <li>Jika overfit → tambah augmentasi, kurangi epochs</li>
          <li>Jika underfit → tambah epochs, naikkan imgsz</li>
          <li>Jika kelas kecil sulit terdeteksi → gunakan <b>mosaic</b></li>
          <li>Gunakan <b>early stopping</b> jika training tidak membaik</li>
        </ul>
      </div>

      <h3>6. Kesalahan Umum</h3>
      <div class="warning-box">
        <ul>
          <li>Batch size terlalu besar → out of memory</li>
          <li>Tidak melihat grafik loss → training gagal tak disadari</li>
          <li>Val set tidak mewakili kondisi real</li>
        </ul>
      </div>

      <h3>7. Tugas Praktik</h3>
      <p>1) Lakukan training minimal 50 epochs</p>
      <p>2) Screenshot grafik loss & mAP</p>
      <p>3) Tulis 1 paragraf analisis hasil training kamu</p>

      <h3>8. Rangkuman</h3>
      <div class="info-box">
        <p>✔ Training bisa via CLI atau Python</p>
        <p>✔ mAP adalah indikator utama keberhasilan model</p>
        <p>✔ Tuning wajib memperhatikan loss & performa val</p>
      </div>
    `
  },
  {
    id: 5,
    title: "Evaluasi Model, Export, Deployment, & Optimasi di Web",
    week: "Minggu 5",
    topics: [
      "Validasi model",
      "Export format deployment",
      "ONNX inference di web",
      "Optimasi latency & size"
    ],
    content: `
      <h2>Pertemuan 5: Evaluasi, Deployment, & Optimasi Model YOLOv8</h2>

      <h3>1. Validasi Model</h3>
      <p>Validasi dilakukan untuk mengukur performa model pada data yang tidak digunakan saat training:</p>
      <div class="code-block">yolo val model=best.pt data=dataset.yaml</div>

      <h3>2. Memahami Confusion Matrix</h3>
      <p>Confusion matrix membantu kita memahami:</p>
      <ul>
        <li>False Positive → model mendeteksi objek yang tidak ada</li>
        <li>False Negative → model gagal mendeteksi objek yang ada</li>
        <li>True Positive → deteksi benar</li>
        <li>True Negative → background benar tidak dianggap objek</li>
      </ul>

      <h3>3. Export Model</h3>
      <p>YOLO mendukung banyak format untuk deployment:</p>
      <div class="code-block">model.export(format="onnx")</div>
      <p>Format lain:</p>
      <ul>
        <li>TensorRT → GPU inference sangat cepat</li>
        <li>OpenVINO → CPU inference optimal</li>
        <li>CoreML → untuk iOS</li>
      </ul>

      <h3>4. Deployment di Web</h3>
      <p>Untuk inference YOLO di web bisa menggunakan:</p>
      <ul>
        <li>ONNX Runtime Web</li>
        <li>TensorFlow.js</li>
        <li>WebGPU acceleration</li>
      </ul>

      <h3>5. Tips Optimasi</h3>
      <div class="info-box">
        <ul>
          <li>Gunakan model kecil jika target device bukan GPU</li>
          <li>Kompresi model ONNX dengan <b>quantization</b> (FP32 → FP16/INT8)</li>
          <li>Gunakan <b>NMS threshold</b> optimal (0.3–0.5)</li>
          <li>Resize input di 640 atau 320 jika latency kritis</li>
        </ul>
      </div>

      <h3>6. Kesalahan Fatal Deployment</h3>
      <div class="warning-box">
        ⚠ Jangan deploy model tanpa test ke test set baru!
        ⚠ Jangan gunakan gambar training sebagai test saat demo ke user!
      </div>

      <h3>7. Latihan Deployment</h3>
      <p>1) Export model kamu ke ONNX</p>
      <p>2) Jalankan inference dengan 3 gambar baru</p>
      <p>3) Tulis analisis hasil deploy (confidence stabil/tidak, ada salah deteksi?)</p>

      <h3>8. Rangkuman</h3>
      <div class="info-box">
        <p>✔ Evaluasi wajib dengan confusion matrix & mAP</p>
        <p>✔ Export ONNX = format universal untuk deployment</p>
        <p>✔ Optimasi penting untuk inference di edge & web</p>
      </div>
    `
  }
];


function renderPertemuanCards() {
  const grid = document.getElementById('pertemuanGrid');
  grid.innerHTML = '';
  pertemuanData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'pertemuan-card';
    card.innerHTML = `
      <div class="week">${item.week}</div>
      <h3>${item.title}</h3>
      <ul>${item.topics.map(t => `<li>${t}</li>`).join('')}</ul>
    `;
    card.onclick = () => showDetail(item);
    grid.appendChild(card);
  });
}

function showSection(sectionId) {
  document.querySelectorAll('.content-section').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
  if (sectionId === 'materi') renderPertemuanCards();
}

function showDetail(item) {
  document.getElementById('detailContent').innerHTML = item.content;
  showSection('detail');
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(link.dataset.section);
  });
});

// Load home
renderPertemuanCards();