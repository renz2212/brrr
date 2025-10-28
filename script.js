// ==========================================================
// File: script.js
// JavaScript untuk interaksi di Blog Narendra Warih Kusuma
// ==========================================================

// 1. Fungsi untuk mengubah warna latar belakang artikel saat mouse masuk (onmouseover)
function ubahWarna(element) {
    // Mengubah warna latar belakang menjadi sedikit lebih terang atau aksen
    element.style.backgroundColor = '#e9ecef'; // Sesuai dengan --hover-color di CSS
    
    // Menambahkan bayangan untuk kesan "pop out"
    element.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
}

// 2. Fungsi untuk mengembalikan warna latar belakang artikel saat mouse keluar (onmouseout)
function kembalikanWarna(element) {
    // Mengembalikan ke warna latar belakang kartu default
    element.style.backgroundColor = '#ffffff'; // Sesuai dengan --card-background di CSS
    
    // Menghapus bayangan
    element.style.boxShadow = 'none';
}

// 3. Fungsi untuk menampilkan pesan (alert) saat mengklik "Baca Selengkapnya" pada artikel pertama
function tampilkanPesan() {
    alert("Anda akan diarahkan ke halaman artikel Laptop! Selamat membaca dan belajar finansial.");
}

// ==========================================================
// File: script.js
// JavaScript untuk interaksi di Blog Narendra Warih Kusuma
// ==========================================================

// 1. Fungsi untuk mengubah warna latar belakang artikel saat mouse masuk (onmouseover)
function ubahWarna(element) {
    // Mengubah warna latar belakang menjadi sedikit lebih terang atau aksen
    element.style.backgroundColor = '#e9ecef'; // Sesuai dengan --hover-color di CSS
    
    // Menambahkan bayangan untuk kesan "pop out"
    element.style.boxShadow = '0 0 15px rgba(0, 0, 0, 0.15)'; // Meningkatkan bayangan sedikit saat hover
    element.style.transform = 'translateY(-2px)'; // Sedikit mengangkat elemen (untuk kartu)
}

// 2. Fungsi untuk mengembalikan warna latar belakang artikel saat mouse keluar (onmouseout)
function kembalikanWarna(element) {
    // Mengembalikan ke warna latar belakang kartu default
    element.style.backgroundColor = '#ffffff'; // Sesuai dengan --card-background di CSS
    
    // Mengembalikan properti transisi ke kondisi awal
    element.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)'; // Menggunakan bayangan default kartu
    element.style.transform = 'translateY(0)';
}

// 3. Fungsi untuk menampilkan pesan (alert) saat mengklik "Kembali ke Menu Utama"
function tampilkanPesan() {
    alert("Anda akan diarahkan kembali ke halaman utama. Terima kasih sudah membaca!");
}


// ==========================================================
// FUNGSI TAMBAHAN UNTUK KESIAPAN HOSTING & UX
// ==========================================================

// 4. Highlight Tautan Navigasi yang Aktif
// Fungsi ini menandai tautan navigasi (header utama dan sub-navigasi literasi)
// yang href-nya cocok dengan nama file halaman saat ini.
function highlightActiveNav() {
    const path = window.location.pathname;
    // Mendapatkan nama file saat ini (e.g., '/tujuan.html' atau 'tujuan.html')
    const currentPage = path.substring(path.lastIndexOf('/') + 1);

    // Menggabungkan semua tautan dari navigasi utama dan sub-navigasi
    const allLinks = document.querySelectorAll('header nav a, .lit-f a');

    allLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        
        // Memeriksa apakah href tautan cocok dengan halaman saat ini
        if (linkHref === currentPage) {
            // Menambahkan kelas 'active' ke elemen <li> parent-nya atau ke tautan itu sendiri
            link.classList.add('active');
            
            // Tambahan: Menonaktifkan link navigasi aktif agar tidak bisa diklik ulang
            link.style.pointerEvents = 'none'; 
        }
    });
}

// 5. Menerapkan Efek Hover ke Semua Elemen yang Relevan melalui JS
// Ini menggantikan kebutuhan untuk menulis onmouseover/onmouseout di setiap tag HTML.
function addHoverEffectsToCards() {
    // Memilih semua elemen yang butuh efek hover (artikel post dan kartu buku)
    const hoverElements = document.querySelectorAll('.post, .card');

    hoverElements.forEach(element => {
        // Hanya tambahkan event listener jika belum ada atribut onmouseover (untuk menghindari duplikasi)
        if (!element.hasAttribute('onmouseover')) {
             element.addEventListener('mouseover', () => ubahWarna(element));
             element.addEventListener('mouseout', () => kembalikanWarna(element));
        }
    });
}


// ==========================================================
// INITIALIZATION
// Memastikan semua fungsi dijalankan setelah DOM selesai dimuat
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    console.log("Blog Scripts Initialized.");
    highlightActiveNav();
    addHoverEffectsToCards();
});


const scrollBtn = document.getElementById("scrollToTop");

// tampilkan tombol saat pengguna scroll ke bawah > 200px
window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
};

// scroll ke atas saat tombol diklik
scrollBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

