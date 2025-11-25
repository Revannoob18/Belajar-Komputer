// Navigation between pages
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(pageId);
    selectedPage.classList.add('active');
    
    // Show/hide navigation menu
    const navMenu = document.getElementById('nav-menu');
    if (pageId === 'home') {
        navMenu.style.display = 'none';
    } else {
        navMenu.style.display = 'block';
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Hardware Modal Data
const hardwareData = {
    cpu: {
        icon: '🧠',
        name: 'CPU (Central Processing Unit)',
        description: 'CPU adalah otak dari komputer. Komponen ini bertanggung jawab untuk menjalankan semua instruksi dan melakukan perhitungan. CPU terdiri dari miliaran transistor yang bekerja dengan kecepatan sangat tinggi.',
        function: '<strong>Fungsi Utama:</strong><br>• Mengeksekusi instruksi program<br>• Melakukan operasi aritmatika (tambah, kurang, kali, bagi)<br>• Melakukan operasi logika (AND, OR, NOT)<br>• Mengontrol aliran data antara komponen<br>• Menentukan kecepatan dan performa komputer<br><br><strong>Bagian-bagian CPU:</strong><br>• ALU (Arithmetic Logic Unit): Melakukan perhitungan<br>• Control Unit: Mengatur operasi CPU<br>• Register: Penyimpanan data sementara super cepat<br>• Cache: Memori kecil yang sangat cepat',
        example: '<strong>Contoh CPU Populer:</strong><br>• Intel: Core i3, i5, i7, i9<br>• AMD: Ryzen 3, 5, 7, 9<br>• Apple: M1, M2, M3<br><br><strong>Kecepatan CPU:</strong> Diukur dalam GHz (GigaHertz). CPU 3.5 GHz = 3.500.000.000 operasi per detik!'
    },
    monitor: {
        icon: '🖥️',
        name: 'Monitor',
        description: 'Monitor adalah perangkat output yang menampilkan hasil pemrosesan data dalam bentuk visual (gambar dan teks). Monitor modern menggunakan teknologi LED atau LCD yang hemat energi.',
        function: '<strong>Fungsi Utama:</strong><br>• Menampilkan interface sistem operasi<br>• Menunjukkan hasil pekerjaan pengguna<br>• Media interaksi visual dengan komputer<br>• Menampilkan video, gambar, dan teks<br>• Memungkinkan multitasking dengan tampilan luas<br><br><strong>Spesifikasi Monitor:</strong><br>• Resolusi: HD (1366x768), Full HD (1920x1080), 4K (3840x2160)<br>• Refresh Rate: 60Hz, 144Hz, 240Hz (untuk gaming)<br>• Panel: IPS (warna akurat), TN (cepat), VA (kontras tinggi)',
        example: '<strong>Jenis Monitor:</strong><br>• LED Monitor: Paling umum, hemat energi<br>• LCD Monitor: Teknologi lama tapi masih digunakan<br>• OLED: Warna hitam sempurna, kontras tinggi<br>• Curved Monitor: Layar melengkung untuk pengalaman imersif<br><br><strong>Ukuran:</strong> 19", 21", 24", 27", 32" dan lebih besar'
    },
    keyboard: {
        icon: '⌨️',
        name: 'Keyboard',
        description: 'Keyboard adalah perangkat input utama yang digunakan untuk memasukkan teks dan perintah ke komputer. Keyboard standar memiliki 104 tombol dengan layout QWERTY.',
        function: '<strong>Fungsi Utama:</strong><br>• Mengetik teks dan angka<br>• Menjalankan shortcut (Ctrl+C, Ctrl+V, dll)<br>• Navigasi dalam sistem operasi<br>• Input data ke berbagai aplikasi<br>• Fungsi khusus (F1-F12)<br><br><strong>Jenis Tombol:</strong><br>• Huruf & Angka: Input karakter<br>• Function Keys (F1-F12): Fungsi khusus<br>• Modifier Keys: Ctrl, Alt, Shift<br>• Arrow Keys: Navigasi<br>• Numpad: Input angka cepat',
        example: '<strong>Jenis Keyboard:</strong><br>• Mechanical: Responsif, tahan lama, suara klik (untuk gamer/programmer)<br>• Membrane: Hening, murah, umum digunakan<br>• Wireless: Tanpa kabel, praktis<br>• Gaming Keyboard: RGB lighting, macro keys<br>• Ergonomic: Desain nyaman untuk kesehatan<br><br><strong>Shortcut Penting:</strong><br>Ctrl+C (Copy), Ctrl+V (Paste), Ctrl+Z (Undo), Alt+Tab (Switch window)'
    },
    mouse: {
        icon: '🖱️',
        name: 'Mouse',
        description: 'Mouse adalah perangkat input yang digunakan untuk menggerakkan kursor dan memilih objek di layar. Mouse modern menggunakan sensor optical atau laser untuk mendeteksi gerakan.',
        function: '<strong>Fungsi Utama:</strong><br>• Menggerakkan pointer/kursor di layar<br>• Left Click: Memilih dan membuka file/program<br>• Right Click: Menampilkan menu konteks<br>• Double Click: Membuka file/folder<br>• Drag and Drop: Memindahkan objek<br>• Scroll Wheel: Menggulung halaman naik/turun<br><br><strong>Teknik Penggunaan:</strong><br>• Click: Menekan tombol sekali<br>• Double Click: Menekan cepat 2x<br>• Drag: Tahan tombol sambil gerakkan mouse<br>• Scroll: Putar roda tengah',
        example: '<strong>Jenis Mouse:</strong><br>• Optical Mouse: Menggunakan LED, akurat di berbagai permukaan<br>• Laser Mouse: Lebih presisi, bisa di permukaan kaca<br>• Wireless Mouse: Tanpa kabel, menggunakan USB dongle/Bluetooth<br>• Gaming Mouse: DPI tinggi (sampai 20.000), tombol tambahan<br>• Trackball: Bola di atas, tidak perlu gerakkan mouse<br><br><strong>DPI:</strong> Dots Per Inch - semakin tinggi DPI, semakin sensitif mouse'
    },
    ram: {
        icon: '💾',
        name: 'RAM (Random Access Memory)',
        description: 'RAM adalah memori sementara yang digunakan untuk menyimpan data dan program yang sedang berjalan. RAM bersifat volatile, artinya data hilang saat komputer dimatikan. Semakin besar RAM, semakin banyak program yang bisa berjalan bersamaan.',
        function: '<strong>Fungsi Utama:</strong><br>• Menyimpan data sementara saat komputer aktif<br>• Mempercepat akses data oleh CPU (lebih cepat dari HDD/SSD)<br>• Menjalankan multiple aplikasi bersamaan (multitasking)<br>• Mempengaruhi kecepatan loading aplikasi<br>• Buffer untuk video editing dan gaming<br><br><strong>Cara Kerja:</strong><br>1. Program dibuka → Data dimuat ke RAM<br>2. CPU membaca/menulis data ke RAM<br>3. RAM menyimpan data selama program aktif<br>4. Komputer dimatikan → Data di RAM hilang',
        example: '<strong>Kapasitas & Kebutuhan:</strong><br>• 4GB: Browsing, Office ringan<br>• 8GB: Multitasking, gaming ringan<br>• 16GB: Gaming berat, editing foto/video<br>• 32GB+: Professional work (3D rendering, programming)<br><br><strong>Jenis RAM:</strong><br>• DDR3: Teknologi lama (2007)<br>• DDR4: Standar saat ini (2014)<br>• DDR5: Teknologi terbaru (2020), lebih cepat<br><br><strong>Kecepatan:</strong> 2400MHz, 3200MHz, 4800MHz - semakin tinggi semakin cepat'
    },
    storage: {
        icon: '💿',
        name: 'Harddisk / SSD',
        description: 'Perangkat penyimpanan permanen untuk menyimpan sistem operasi, program, dan file pengguna. Data tetap tersimpan meskipun komputer dimatikan. Ada dua jenis utama: HDD (mechanical) dan SSD (electronic).',
        function: '<strong>Fungsi Utama:</strong><br>• Menyimpan data permanen (dokumen, foto, video, musik)<br>• Menyimpan sistem operasi (Windows, Linux, MacOS)<br>• Menyimpan aplikasi dan game<br>• Data tidak hilang saat komputer dimatikan<br>• Backup dan arsip data penting<br><br><strong>Cara Kerja HDD:</strong><br>• Menggunakan piringan magnetik yang berputar<br>• Jarum pembaca menulis/membaca data<br>• Seperti piringan hitam musik<br><br><strong>Cara Kerja SSD:</strong><br>• Menggunakan chip memory (seperti flashdisk)<br>• Tidak ada bagian bergerak<br>• Akses data langsung ke chip',
        example: '<strong>Perbandingan HDD vs SSD:</strong><br><br><strong>HDD (Hard Disk Drive):</strong><br>• Lebih murah (1TB ≈ Rp 500rb)<br>• Kapasitas besar (sampai 10TB+)<br>• Lebih lambat (100-150 MB/s)<br>• Ada suara saat beroperasi<br>• Cocok untuk: Storage data besar, budget terbatas<br><br><strong>SSD (Solid State Drive):</strong><br>• Lebih mahal (1TB ≈ Rp 1.5jt)<br>• Kapasitas terbatas tapi cukup<br>• Sangat cepat (500-3500 MB/s)<br>• Tidak ada suara (silent)<br>• Tahan guncangan, hemat energi<br>• Cocok untuk: Sistem operasi, aplikasi, gaming<br><br><strong>Rekomendasi:</strong> SSD untuk OS + HDD untuk storage'
    },
    motherboard: {
        icon: '🔌',
        name: 'Motherboard (Papan Induk)',
        description: 'Motherboard adalah papan sirkuit utama yang menghubungkan semua komponen komputer. Semua hardware terpasang dan berkomunikasi melalui motherboard. Motherboard menentukan jenis CPU, RAM, dan komponen lain yang bisa dipasang.',
        function: '<strong>Fungsi Utama:</strong><br>• Menghubungkan semua komponen hardware<br>• Menyediakan jalur komunikasi antar komponen (BUS)<br>• Menyuplai daya ke komponen<br>• Menentukan kompatibilitas hardware<br>• Mengatur komunikasi CPU dengan perangkat lain<br><br><strong>Komponen di Motherboard:</strong><br>• Socket CPU: Tempat memasang processor<br>• Slot RAM: Untuk memory module<br>• Slot PCIe: Untuk GPU, sound card, dll<br>• SATA Port: Untuk HDD/SSD<br>• USB Port: Untuk perangkat eksternal<br>• BIOS/UEFI Chip: Firmware motherboard',
        example: '<strong>Jenis & Ukuran Motherboard:</strong><br>• ATX: Ukuran standar (305x244mm)<br>• Micro-ATX: Lebih kecil, lebih murah<br>• Mini-ITX: Sangat kecil, untuk PC compact<br>• E-ATX: Ekstra besar, untuk workstation<br><br><strong>Chipset Populer:</strong><br>• Intel: Z790, B760 (untuk CPU Intel gen 12-13)<br>• AMD: X670, B650 (untuk CPU Ryzen 7000)<br><br><strong>Fitur Modern:</strong><br>• RGB Lighting: Lampu dekoratif<br>• Wi-Fi & Bluetooth built-in<br>• M.2 Slot: Untuk SSD super cepat<br>• USB 3.2/4.0: Transfer data cepat'
    },
    psu: {
        icon: '⚡',
        name: 'Power Supply Unit (PSU)',
        description: 'PSU mengubah listrik AC dari stopkontak (220V di Indonesia) menjadi listrik DC dengan berbagai voltase (3.3V, 5V, 12V) yang dibutuhkan komponen komputer. PSU yang bagus penting untuk stabilitas dan keamanan komputer.',
        function: '<strong>Fungsi Utama:</strong><br>• Mengkonversi listrik AC (Alternating Current) ke DC (Direct Current)<br>• Menyuplai daya ke semua komponen (CPU, GPU, HDD, dll)<br>• Melindungi dari lonjakan listrik (surge protection)<br>• Menstabilkan tegangan listrik<br>• Over-voltage, over-current, over-temperature protection<br><br><strong>Output Voltage:</strong><br>• +3.3V: Untuk chipset, RAM<br>• +5V: Untuk HDD, SSD, USB<br>• +12V: Untuk CPU, GPU (komponen paling rakus daya)<br>• -12V & +5VSB: Untuk fitur khusus',
        example: '<strong>Kapasitas PSU:</strong><br>• 350-450W: PC Office ringan<br>• 500-650W: Gaming menengah<br>• 750-850W: Gaming high-end<br>• 1000W+: Workstation, multi-GPU<br><br><strong>Sertifikasi Efisiensi (80 PLUS):</strong><br>• 80 PLUS White: 80% efisien<br>• 80 PLUS Bronze: 82-85% efisien<br>• 80 PLUS Silver: 85-88% efisien<br>• 80 PLUS Gold: 87-90% efisien<br>• 80 PLUS Platinum: 89-92% efisien<br>• 80 PLUS Titanium: 90-94% efisien<br><br><strong>Tips:</strong> Jangan beli PSU murah! PSU jelek bisa merusak semua komponen. Pilih brand terpercaya (Corsair, Seasonic, EVGA)'
    }
};

// Show Hardware Modal
function showHardwareModal(type) {
    const modal = document.getElementById('hardware-modal');
    const modalBody = document.getElementById('modal-body');
    const data = hardwareData[type];
    
    modalBody.innerHTML = `
        <div class="modal-icon">${data.icon}</div>
        <h3>${data.name}</h3>
        <p>${data.description}</p>
        <p>${data.function}</p>
        <p>${data.example}</p>
    `;
    
    modal.classList.add('show');
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('hardware-modal');
    modal.classList.remove('show');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('hardware-modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Quiz Data
const quizQuestions = [
    {
        question: 'Apa kepanjangan dari CPU?',
        options: [
            'Central Processing Unit',
            'Computer Personal Unit',
            'Central Program Unit',
            'Computer Processing Unit'
        ],
        correct: 0,
        category: 'hardware'
    },
    {
        question: 'Komponen mana yang berfungsi sebagai "otak" komputer?',
        options: ['RAM', 'Harddisk', 'CPU', 'Motherboard'],
        correct: 2,
        category: 'hardware'
    },
    {
        question: 'Apa fungsi utama RAM pada komputer?',
        options: [
            'Menyimpan data permanen',
            'Menyimpan data sementara saat komputer aktif',
            'Menampilkan gambar di layar',
            'Mengolah data'
        ],
        correct: 1,
        category: 'hardware'
    },
    {
        question: 'Manakah yang termasuk perangkat INPUT?',
        options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'],
        correct: 2,
        category: 'pengantar'
    },
    {
        question: 'SSD lebih cepat dibandingkan Harddisk karena...',
        options: [
            'Menggunakan komponen elektronik tanpa bagian mekanik',
            'Kapasitasnya lebih besar',
            'Harganya lebih murah',
            'Ukurannya lebih besar'
        ],
        correct: 0,
        category: 'hardware'
    },
    {
        question: 'Manakah yang termasuk Sistem Operasi?',
        options: [
            'Microsoft Word',
            'Google Chrome',
            'Windows 10',
            'Adobe Photoshop'
        ],
        correct: 2,
        category: 'software'
    },
    {
        question: 'Urutan proses kerja komputer yang benar adalah...',
        options: [
            'Input → Process → Output → Storage',
            'Process → Input → Storage → Output',
            'Output → Input → Process → Storage',
            'Storage → Process → Input → Output'
        ],
        correct: 0,
        category: 'pengantar'
    },
    {
        question: 'Apa fungsi utama dari Motherboard?',
        options: [
            'Menyimpan data',
            'Menghubungkan semua komponen komputer',
            'Menampilkan gambar',
            'Memproses data'
        ],
        correct: 1,
        category: 'hardware'
    },
    {
        question: 'Software yang digunakan untuk mengakses internet adalah...',
        options: [
            'Microsoft Word',
            'Media Player',
            'Browser',
            'Paint'
        ],
        correct: 2,
        category: 'software'
    },
    {
        question: 'Perangkat mana yang berfungsi sebagai OUTPUT?',
        options: ['Mouse', 'Keyboard', 'Scanner', 'Monitor'],
        correct: 3,
        category: 'pengantar'
    },
    {
        question: 'RAM bersifat volatile artinya...',
        options: [
            'Data tetap tersimpan saat komputer dimatikan',
            'Data hilang saat komputer dimatikan',
            'Sangat cepat',
            'Sangat mahal'
        ],
        correct: 1,
        category: 'hardware'
    },
    {
        question: 'Berapa byte dalam 1 Kilobyte (KB)?',
        options: ['100 byte', '1000 byte', '1024 byte', '10000 byte'],
        correct: 2,
        category: 'pengantar'
    },
    {
        question: 'Apa fungsi dari Power Supply Unit (PSU)?',
        options: [
            'Menyimpan data',
            'Mengubah listrik AC menjadi DC',
            'Mendinginkan komputer',
            'Menghubungkan ke internet'
        ],
        correct: 1,
        category: 'hardware'
    },
    {
        question: 'Sistem operasi open-source yang gratis adalah...',
        options: ['Windows', 'MacOS', 'Linux', 'iOS'],
        correct: 2,
        category: 'software'
    },
    {
        question: 'Perangkat yang mengubah gerakan tangan menjadi gerakan kursor adalah...',
        options: ['Keyboard', 'Mouse', 'Monitor', 'Printer'],
        correct: 1,
        category: 'hardware'
    },
    {
        question: 'Kapasitas RAM 8GB sama dengan...',
        options: ['8000 MB', '8192 MB', '800 MB', '80 MB'],
        correct: 1,
        category: 'hardware'
    },
    {
        question: 'Aplikasi untuk mengolah kata dan membuat dokumen adalah...',
        options: ['Excel', 'PowerPoint', 'Word', 'Paint'],
        correct: 2,
        category: 'software'
    },
    {
        question: 'Shortcut keyboard untuk Copy adalah...',
        options: ['Ctrl + V', 'Ctrl + C', 'Ctrl + X', 'Ctrl + Z'],
        correct: 1,
        category: 'pengantar'
    },
    {
        question: 'Jenis monitor dengan kualitas gambar terbaik dan warna hitam sempurna adalah...',
        options: ['LCD', 'LED', 'OLED', 'CRT'],
        correct: 2,
        category: 'hardware'
    },
    {
        question: 'Komponen yang menentukan kompatibilitas CPU dan RAM adalah...',
        options: ['Power Supply', 'Motherboard', 'Harddisk', 'Monitor'],
        correct: 1,
        category: 'hardware'
    },
    {
        question: 'Browser yang dikembangkan oleh Google adalah...',
        options: ['Firefox', 'Safari', 'Chrome', 'Edge'],
        correct: 2,
        category: 'software'
    },
    {
        question: 'Kecepatan CPU diukur dalam satuan...',
        options: ['MB (Megabyte)', 'GHz (Gigahertz)', 'GB (Gigabyte)', 'DPI (Dots Per Inch)'],
        correct: 1,
        category: 'hardware'
    },
    {
        question: '1 Terabyte (TB) sama dengan...',
        options: ['1000 GB', '1024 GB', '100 GB', '10 GB'],
        correct: 1,
        category: 'pengantar'
    },
    {
        question: 'Software yang paling pertama dijalankan saat komputer dinyalakan adalah...',
        options: ['Browser', 'Antivirus', 'Sistem Operasi', 'Microsoft Office'],
        correct: 2,
        category: 'software'
    },
    {
        question: 'Manakah yang BUKAN termasuk sistem operasi?',
        options: ['Ubuntu', 'Photoshop', 'Android', 'Windows'],
        correct: 1,
        category: 'software'
    }
];

let currentQuestionIndex = 0;
let score = 0;
let answeredCorrectly = false;

// Start Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answeredCorrectly = false;
    
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('back-from-quiz').style.display = 'none';
    
    document.getElementById('total-questions').textContent = quizQuestions.length;
    document.getElementById('current-score').textContent = score;
    
    showQuestion();
}

// Show Question
function showQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });
    
    document.getElementById('feedback').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    answeredCorrectly = false;
}

// Select Answer
function selectAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestionIndex];
    const buttons = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('feedback');
    
    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);
    
    // Check answer
    if (selectedIndex === question.correct) {
        buttons[selectedIndex].classList.add('correct');
        feedback.textContent = '✓ Benar! Jawaban Anda tepat.';
        feedback.className = 'feedback correct';
        score++;
        answeredCorrectly = true;
        document.getElementById('current-score').textContent = score;
    } else {
        buttons[selectedIndex].classList.add('incorrect');
        buttons[question.correct].classList.add('correct');
        feedback.textContent = '✗ Salah. Jawaban yang benar adalah: ' + question.options[question.correct];
        feedback.className = 'feedback incorrect';
    }
    
    feedback.style.display = 'block';
    document.getElementById('next-btn').style.display = 'block';
}

// Next Question
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// Show Result
function showResult() {
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';
    
    document.getElementById('final-score').textContent = score;
    document.getElementById('max-score').textContent = quizQuestions.length;
    
    const percentage = (score / quizQuestions.length) * 100;
    let message = '';
    
    if (percentage === 100) {
        message = '🎉 Sempurna! Anda menguasai materi dengan sangat baik!';
    } else if (percentage >= 80) {
        message = '👏 Bagus sekali! Anda memahami sebagian besar materi dengan baik.';
    } else if (percentage >= 60) {
        message = '👍 Cukup baik! Terus belajar untuk meningkatkan pemahaman Anda.';
    } else if (percentage >= 40) {
        message = '💪 Perlu lebih banyak belajar. Ulangi materi dan coba lagi!';
    } else {
        message = '📚 Jangan menyerah! Pelajari kembali materi dengan teliti dan coba lagi.';
    }
    
    document.getElementById('result-message').textContent = message;
}

// Restart Quiz
function restartQuiz() {
    startQuiz();
}

// Initialize - Show home page on load
window.onload = function() {
    showPage('home');
}
