// --- Konfigurasi ---
const totalPhotos = 12; // Ubah sesuai jumlah foto kamu (misal 8-15)
// GANTI PESAN INI:
const letterTitle = "Untuk Kesayanganku,";
const letterContent = "Hai sayang! Selamat ulang tahun ya. Aku buatin web ini spesial buat kamu. Maaf kalau sederhana, tapi semoga kamu suka. Terima kasih udah jadi orang yang paling sabar ngadepin aku. Semoga di tahun ini semua impian kamu tercapai.Dan semoga kamu selalu dilimpahkan kebahagiaan. I Love You! ❤️";

// --- Logic Tombol Lari (Prank) ---
const btnNo = document.getElementById('btnNo');

// Fungsi untuk mengacak posisi
function moveButton() {
    // Kita kurangi area agar tombol tidak lari sampai keluar layar banget
    const maxWidth = window.innerWidth - btnNo.offsetWidth - 20; 
    const maxHeight = window.innerHeight - btnNo.offsetHeight - 20;

    const x = Math.max(10, Math.floor(Math.random() * maxWidth));
    const y = Math.max(10, Math.floor(Math.random() * maxHeight));
    
    btnNo.style.position = 'fixed'; // Ubah posisi jadi bebas
    btnNo.style.left = `${x}px`;
    btnNo.style.top = `${y}px`;
}

// Event untuk PC/Laptop (Mouse)
btnNo.addEventListener('mouseover', moveButton);

// Event untuk HP (Layar Sentuh)
btnNo.addEventListener('touchstart', function(e) {
    e.preventDefault(); // Mencegah tombol ter-klik tidak sengaja
    moveButton();
});

// Event klik biasa (jaga-jaga kalau dia berhasil nge-klik)
btnNo.addEventListener('click', function(e) {
    e.preventDefault();
    moveButton();
});

// --- Navigasi Halaman (VERSI PERBAIKAN) ---
function goToPage(pageId) {
    // 1. Sembunyikan halaman yang sedang aktif saat ini
    const currentActive = document.querySelector('.full-screen.active');
    if (currentActive) {
        currentActive.classList.remove('active');
        currentActive.classList.add('hidden');
        
        // Tunggu animasi selesai baru di-display none
        setTimeout(() => {
            currentActive.style.display = 'none';
        }, 1000); // Sesuaikan dengan durasi transisi CSS
    }

    // 2. Siapkan halaman tujuan
    const target = document.getElementById(pageId);
    
    // Pastikan halaman tujuan terlihat (display: flex) SEBELUM animasi masuk
    target.style.display = 'flex';
    
    // Beri sedikit jeda agar browser sadar perubahan display, baru mulai animasi fade-in
    setTimeout(() => {
        target.classList.remove('hidden');
        target.classList.add('active');
    }, 50);
}

btnYes.addEventListener('click', () => {
    bgMusic.play().catch(e => console.log("Audio play failed usually due to browser policy"));
    goToPage('page2');
    loadPhotos();
});

document.getElementById('nextToPage3').addEventListener('click', () => {
    goToPage('page3');
    typeWriter();
});

document.getElementById('nextToPage4').addEventListener('click', () => {
    goToPage('page4');
});

// --- Load Foto Otomatis ---
function loadPhotos() {
    const grid = document.getElementById('photoGrid');
    grid.innerHTML = ''; // Reset
    for (let i = 1; i <= totalPhotos; i++) {
        const div = document.createElement('div');
        div.className = 'photo-card';
        // Pastikan nama file foto di folder img adalah foto1.jpg, foto2.jpg, dst
        div.innerHTML = `<img src="foto${i}.jpeg" alt="Kenangan ${i}">`;
        grid.appendChild(div);
    }
}

// --- Efek Mengetik (Typewriter) ---
let i = 0;
function typeWriter() {
    document.getElementById('typingTitle').innerText = letterTitle;
    const textElement = document.getElementById('typingText');
    textElement.innerHTML = '';
    i = 0;
    
    function typing() {
        if (i < letterContent.length) {
            textElement.innerHTML += letterContent.charAt(i);
            i++;
            setTimeout(typing, 70); // Kecepatan mengetik
        }
    }
    typing();
}

// --- Tiup Lilin & Confetti ---
const flame = document.getElementById('flame');
const cakeInstruction = document.getElementById('cakeInstruction');
const wishes = document.getElementById('wishes');

flame.addEventListener('click', () => {
    // 1. Matikan Api
    flame.style.display = 'none';
    cakeInstruction.innerText = "Yey! Make a wish... ✨";
    
    // 2. Tampilkan Ucapan
    wishes.classList.add('show-wishes');
    
    // 3. Ledakan Confetti
    triggerConfetti();
    
    // 4. Putar lagu Happy Birthday (opsional, jika musik background beda)
    // const hbdAudio = new Audio('path/to/hbd-sound.mp3'); hbdAudio.play();
});

function triggerConfetti() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // Confetti dari kiri dan kanan
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}