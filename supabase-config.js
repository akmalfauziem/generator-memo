// ==================== KONFIGURASI SUPABASE PUSAT ====================
const SUPABASE_URL = 'https://akgjkgkgfzdpfoyfmxno.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFrZ2prZ2tnZnpkcGZveWZteG5vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI1NDU0NDEsImV4cCI6MjEwODEyMTQ0MX0.akKCYFg_9OY77CDIrCKVYQAzCFxq-vIO0XmqP7yUCXw';

let supabaseClient = null;
try {
    if (window.supabase) {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
} catch (e) {
    console.error("Gagal menginisialisasi Supabase SDK:", e);
}

// Daftar Penandatangan Resmi KIA-WT
const listPersonel = [
    { nama: "Adih Hidayat", jabatan: "SI. Plant KIA-WT" },
    { nama: "Triana Elmawan", jabatan: "SI. Plant KIA-WT" },
    { nama: "Eko Raharjo", jabatan: "Head Of HRBP" },
    { nama: "Ibrohim Aji", jabatan: "Mgr. Plant KIA-WT" },
    { nama: "Gunarso", jabatan: "Production Director" },
    { nama: "Kairawee Teetuan", jabatan: "Operations Director" }
];

// Mapping Jenis Perihal ke File HTML Masing-masing
const routeMap = {
    'status': 'memoperubahanstatus.html',
    'gaji': 'memokekurangangajih.html',
    'jadwal': 'memoperubahanjadwal.html',
    'barang': 'memopermintaanbarang.html',
    'rembus_am': 'rembusan.html',
    'rembus_pulsa': 'rembuspulsa.html'
};

function getBulanRomawi(bulanIndex) {
    const romawi = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
    return romawi[bulanIndex] || "I";
}

function formatTanggalIndo(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    const listBulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sept", "Okt", "Nov", "Des"];
    return `${String(date.getDate()).padStart(2, '0')}-${listBulan[date.getMonth()]}-${date.getFullYear()}`;
}

function generateNomorMemoOtomatis() {
    const today = new Date();
    const tahunSekarang = today.getFullYear();
    const bulanRomawi = getBulanRomawi(today.getMonth());
    let nomorUrut = parseInt(localStorage.getItem('kia_memo_counter') || '1');
    return `${String(nomorUrut).padStart(2, '0')} / SI.KIA-WT / ${bulanRomawi} / ${tahunSekarang}`;
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 4000);
}

function hideToast() {
    const toast = document.getElementById('toast');
    if (toast) toast.classList.add('hidden');
}

// Ambil ID dari URL jika sedang mode Edit (?id=...)
function getEditIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

// ==================== PROTEKSI COPY-PASTE WATERMARK ====================
document.addEventListener('copy', function (e) {
    const selection = window.getSelection().toString();
    if (!selection) return;

    const watermark = `\n\n---
Dokumen & Sistem dibuat oleh: Akmal Fauzie Mustaqim
Hak Cipta Dilindungi © ${new Date().getFullYear()} - Dilarang menyalin atau memodifikasi tanpa izin pembuat asli.`;

    e.preventDefault();
    if (e.clipboardData) {
        e.clipboardData.setData('text/plain', selection + watermark);
    }
});

// Blokir Klik Kanan
document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
});

// Blokir Shortcut DevTools & View Source (F12, Ctrl+U, Ctrl+Shift+I/J/C)
document.addEventListener('keydown', function (e) {
    if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
        (e.ctrlKey && e.key.toUpperCase() === 'U')
    ) {
        e.preventDefault();
        alert('Akses kode sumber dinonaktifkan. Sistem ini dikembangkan oleh Akmal Fauzie Mustaqim.');
    }
});
