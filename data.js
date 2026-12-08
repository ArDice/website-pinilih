/* =====================================================================
   DATA HORTIKULTURA & PETERNAKAN DESA PINILIH
   ---------------------------------------------------------------------
   Cukup edit angka di file ini. Tidak perlu menyentuh script.js.
   Semua angka di bawah masih CONTOH, ganti dengan data resmi.

   Total "Semua Jaga" dan total tiap tabel dihitung otomatis.
   Pisahkan angka dengan koma. Pakai titik untuk desimal (contoh: 1.5).
   ===================================================================== */

/* 1. DAFTAR JAGA
   Urutan tombol pilihan jaga. Nama di sini harus SAMA PERSIS dengan
   nama jaga di tabel HORTIKULTURA dan TERNAK di bawah. */
var JAGA = ['Jaga I', 'Jaga II', 'Jaga III', 'Jaga IV'];

/* 2. DAFTAR JENIS
   Urutan baris di tabel. Mau tambah jenis baru? Tambahkan namanya di sini,
   lalu isi angkanya di setiap jaga di bawah. Nama harus sama persis. */
var JENIS_TANAMAN = ['Pisang', 'Duku / Langsat', 'Rambutan', 'Durian', 'Pepaya', 'Tanaman Hias'];
var JENIS_TERNAK = ['Sapi', 'Kuda', 'Babi', 'Kambing', 'Anjing', 'Ayam Buras', 'Ayam Ras', 'Itik'];

/* 3. DATA HORTIKULTURA PER JAGA
   Format tiap baris:  'Jenis': [ populasi (rumpun), panen (rumpun), produksi (ton) ]
   Jenis yang tidak diisi dianggap 0. */
var HORTIKULTURA = {
    'Jaga I': {
        'Pisang': [1470, 906.4, 8.12],
        'Duku / Langsat': [327, 167.92, 2.3],
        'Rambutan': [370, 215.32, 6.7],
        'Durian': [130, 96.46,],
        'Pepaya': [6, 7, 21],
        'Tanaman Hias': [3000, 2200, 0.9]
    },
    'Jaga II': {
        'Pisang': [840, 1300, 19],
        'Duku / Langsat': [190, 160, 10],
        'Rambutan': [340, 130, 6.5],
        'Durian': [110, 130, 13],
        'Pepaya': [4, 3.27, 49.04],
        'Tanaman Hias': [4000, 3000, 1.2]
    },
    'Jaga III': {
        'Pisang': [1304, 802.5, 7.2],
        'Duku / Langsat': [230, 118.13, 1.44],
        'Rambutan': [395, 229.89, 7.19],
        'Durian': [115, 85.33,],
        'Pepaya': [4.5, 3.7, 29.6],
        'Tanaman Hias': [3000, 2300, 0.9]
    },
    'Jaga IV': {
        'Pisang': [1560, 960, 8.68],
        'Duku / Langsat': [250, 128.38, 1.1],
        'Rambutan': [395, 229.89, 7.19],
        'Durian': [145, 107.59,],
        'Pepaya': [7.5, 6.13, 49.04],
        'Tanaman Hias': [2000, 1500, 0.6]
    }
};

/* 4. DATA TERNAK PER JAGA
   Format tiap baris:  'Jenis': [ jantan (ekor), betina (ekor) ]
   Jenis yang tidak diisi dianggap 0. */
var TERNAK = {
    'Jaga I': {
        'Sapi': [4, 12],
        'Kuda': [0, 0],
        'Babi': [4, 2],
        'Kambing': [0, 0],
        'Anjing': [41, 50],
        'Ayam Buras': [150, 175],
        'Ayam Ras': [, 76000],
        'Itik': [6, 45]
    },
    'Jaga II': {
        'Sapi': [3, 0],
        'Kuda': [0, 0],
        'Babi': [3, 7],
        'Kambing': [1, 0],
        'Anjing': [40, 43],
        'Ayam Buras': [40, 145],
        'Ayam Ras': [, 5000],
        'Itik': [5, 25]
    },
    'Jaga III': {
        'Sapi': [2, 4],
        'Kuda': [0, 0],
        'Babi': [3, 6],
        'Kambing': [0, 0],
        'Anjing': [42, 39],
        'Ayam Buras': [40, 145],
        'Ayam Ras': [, 14000],
        'Itik': [2, 5]
    },
    'Jaga IV': {
        'Sapi': [218, 63],
        'Kuda': [0, 0],
        'Babi': [10, 90],
        'Kambing': [0, 0],
        'Anjing': [32, 43],
        'Ayam Buras': [94, 286],
        'Ayam Ras': [, 58000],
        'Itik': [4, 7]
    }
};


/* 5. CREDIT (tampil di bagian paling bawah halaman)
   nama = nama pembuat, peran = keterangan kecil di bawah nama,
   foto = lokasi file foto (taruh di folder foto/, ukuran kotak/persegi lebih bagus).
   Kalau foto belum ada, otomatis tampil huruf pertama nama. */
var CREDIT = [
    { nama: 'Nama Pembuat 1', peran: 'Mahasiswa KKT', foto: 'foto/credit1.jpg' },
    { nama: 'Nama Pembuat 2', peran: 'Mahasiswa KKT', foto: 'foto/credit2.jpg' }
];
