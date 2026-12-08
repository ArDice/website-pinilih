document.addEventListener('DOMContentLoaded', function () {
    var $ = function (id) { return document.getElementById(id); };

    // NAVBAR + MENU
    var navbar = $('navbar'), menu = $('menu'), keAtas = $('keAtas');
    $('hamburger').addEventListener('click', function () {
        menu.classList.toggle('buka');
        navbar.classList.add('solid');
    });
    menu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { menu.classList.remove('buka'); });
    });

    var sections = document.querySelectorAll('header[id], section[id]');
    var links = menu.querySelectorAll('a');
    function onScroll() {
        navbar.classList.toggle('solid', window.scrollY > 60 || menu.classList.contains('buka'));
        var pos = window.scrollY + 120;
        sections.forEach(function (s) {
            if (pos >= s.offsetTop && pos < s.offsetTop + s.offsetHeight) {
                links.forEach(function (l) { l.classList.toggle('aktif', l.getAttribute('href') === '#' + s.id); });
            }
        });
        keAtas.style.display = window.scrollY > 400 ? 'block' : 'none';
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    keAtas.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    // ANIMASI MUNCUL + BAR KESUBURAN
    var obs = new IntersectionObserver(function (items) {
        items.forEach(function (i) {
            if (i.isIntersecting) {
                i.target.classList.add('tampil');
                i.target.querySelectorAll('.bar i').forEach(function (b) { b.style.width = b.dataset.w + '%'; });
                obs.unobserve(i.target);
            }
        });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });

    // CARI + FILTER JENIS TANAH
    var filter = 'semua';
    function terapkan() {
        var q = $('cari').value.toLowerCase(), ada = 0;
        document.querySelectorAll('#daftarTanah .kartu').forEach(function (k) {
            var cocokTeks = k.textContent.toLowerCase().indexOf(q) !== -1;
            var cocokKat = filter === 'semua' || k.dataset.k === filter;
            var tampil = cocokTeks && cocokKat;
            k.style.display = tampil ? '' : 'none';
            if (tampil) ada++;
        });
        $('kosong').style.display = ada ? 'none' : 'block';
    }
    $('cari').addEventListener('input', terapkan);
    var chipFilter = document.querySelectorAll('.chip[data-f]');
    chipFilter.forEach(function (c) {
        c.addEventListener('click', function () {
            chipFilter.forEach(function (x) { x.classList.remove('aktif'); });
            c.classList.add('aktif');
            filter = c.dataset.f;
            terapkan();
        });
    });

    // FAQ
    document.querySelectorAll('.tanya button').forEach(function (b) {
        b.addEventListener('click', function () {
            var item = b.parentElement, isi = item.querySelector('.jawab');
            var buka = item.classList.toggle('buka');
            isi.style.maxHeight = buka ? isi.scrollHeight + 'px' : 0;
        });
    });

    // ===== DATA ADMINISTRASI (EDIT DI SINI) =====
    var dataDesa = {
        // Sejarah terbentuknya desa. EDIT DI SINI: judul dan isi tiap bagian.
        sejarah: [
            {
                judul: 'Awal Mula: Patani’in Winetin dan Girian Atas',
                isi: 'Desa Pinilih, Kecamatan Dimembe, Kabupaten Minahasa Utara, berawal dari wilayah yang dikenal dengan nama Patani’in Winetin, kemudian disebut Girian Atas. Pada tanggal 28 Juli 1914, sekitar 70 orang dewasa dari Tatelu datang dipimpin oleh Arnold Kaunang untuk membuka permukiman baru. Seiring berjalannya waktu, masyarakat mulai menetap dan membangun kehidupan bersama di wilayah tersebut.'
            },
            {
                judul: 'Menjadi Pinilih dan Disahkan sebagai Desa',
                isi: 'Pada tahun 1923, nama Girian Atas diubah menjadi Pinilih. Jumlah penduduk terus bertambah dengan kedatangan masyarakat dari daerah sekitar. Selanjutnya, pada tanggal 28 Oktober 1927, Desa Pinilih resmi disahkan sebagai desa. Arnold Kaunang kemudian dilantik sebagai Hukum Tua definitif pertama pada 20 Maret 1929.'
            },
            {
                judul: 'Penetapan Hari Ulang Tahun Desa',
                isi: 'Untuk mengenang sejarah awal terbentuknya desa, melalui seminar sejarah pada 14 Juli 2014, disepakati bahwa 28 Juli 1914 ditetapkan sebagai Hari Ulang Tahun Desa Pinilih. Tanggal tersebut menjadi pengingat perjuangan para perintis dalam membangun dan mengembangkan Desa Pinilih hingga saat ini.'
            }
        ],
        // Tempat di desa. EDIT DI SINI: nama, ket (keterangan), foto (contoh: 'foto/kantor-desa.jpg').
        // Biarkan foto kosong ('') untuk menampilkan kotak placeholder.
        tempat: [
            { nama: 'Kantor Hukum Tua', ket: 'Pusat pelayanan dan pemerintahan Desa Pinilih.', foto: 'foto/kantordesa.jpeg' },
            { nama: 'SD GMIM 60 Pinilih', ket: 'Sekolah dasar di Jaga III Desa Pinilih.', foto: 'foto/sdgmim.png' },
            { nama: 'Gereja Gmim Petra Pinilih', ket: 'Warga menanam tanaman obat di pekarangan rumah.', foto: 'foto/gmimpetra.png' },
            { nama: 'Bumi Perkemahan GPDI Pinilih', foto: 'foto/perkemahangpdi.png' },
            { nama: 'Poskesdes Pinilih', foto: 'foto/poskesdes.png' },
            { nama: 'Masjid Al-Jihad Pinilih', foto: 'foto/masjidaljihad.png' },
            { nama: 'Gereja GPDI Karmel Pinilih', foto: 'foto/gpdikarmel.png' },
            { nama: 'Gapura Selamat Datang', foto: 'foto/gapuraselamatdatang.png' },
            { nama: 'Gereja Katolik Stasi Bunda Hati Kudus', foto: 'foto/gerejastasi.png' },
            { nama: 'SD Katolik Sta Maria Goretti Pinilih', foto: 'foto/sdkatolik.png' },
            { nama: 'GMAHK Jemaat Taman Harapan Pinilih', foto: 'foto/gmahk.jpeg' }
        ],
        profil: {
            'Nama Desa': 'Pinilih',
            'Kecamatan': 'Dimembe',
            'Kabupaten': 'Minahasa Utara',
            'Provinsi': 'Sulawesi Utara',
            'Kode Pos': '95375',
            'Tahun Pembentukan': '1914 (disahkan sebagai desa 1927)',
            'Kantor Desa': 'Kantor Hukum Tua Desa Pinilih'
        },
        // Ringkasan (kartu angka di Administrasi & hero). ISI MANUAL, tidak dihitung otomatis.
        ringkasan: {
            jumlahPenduduk: 1632,
            kk: 481,
            jaga: 4,
            luasWilayah: 950 // hektar
        },
        // Luas total lahan (hektar). ISI MANUAL
        luasTotal: 950,
        // ha = luas hektar, persen = persentase dari luas total (ISI MANUAL, total sebaiknya 100)
        lahan: [ // CONTOH: ganti dengan data asli
            { nama: 'Sawah', ha: 32, persen: 20, warna: '#7cb342' },
            { nama: 'Ladang', ha: 98, persen: 35, warna: '#2e7d32' },
            { nama: 'Pemukiman', ha: 19, persen: 14.2, warna: '#8d5a35' },
            { nama: 'Hutan', ha: 500, persen: 23.3, warna: '#14411a' },
            { nama: 'Lainnya', ha: 4, persen: 7.5, warna: '#b0bec5' }
        ]
    };

    (function () {
        var d = dataDesa;

        // Susun data dari data.js (JAGA, JENIS_TANAMAN, JENIS_TERNAK, HORTIKULTURA, TERNAK)
        d.namaJaga = JAGA;
        d.hortikultura = JENIS_TANAMAN.map(function (jenis) {
            return {
                jenis: jenis, jaga: JAGA.map(function (jg) {
                    var r = (HORTIKULTURA[jg] && HORTIKULTURA[jg][jenis]) || [];
                    return { populasi: +r[0] || 0, panen: +r[1] || 0, produksi: +r[2] || 0 };
                })
            };
        });
        d.ternak = JENIS_TERNAK.map(function (jenis) {
            return {
                jenis: jenis, jaga: JAGA.map(function (jg) {
                    var r = (TERNAK[jg] && TERNAK[jg][jenis]) || [];
                    return { jantan: +r[0] || 0, betina: +r[1] || 0 };
                })
            };
        });
        var fmt = function (n) { return n.toLocaleString('id-ID'); };

        var r = d.ringkasan;

        // Ringkasan angka (section Administrasi)
        var ring = [
            ['', fmt(r.jumlahPenduduk), 'Jumlah Penduduk'],
            ['', fmt(r.kk), 'Kepala Keluarga'],
            ['', r.jaga, 'Jumlah Jaga'],
            ['', fmt(r.luasWilayah) + ' ha', 'Luas Wilayah']
        ];
        $('ringkas').innerHTML = ring.map(function (r) {
            return '<div class="kartu"><div class="em">' + r[0] + '</div><b>' + r[1] + '</b><small>' + r[2] + '</small></div>';
        }).join('');

        // Data ringkas di hero (angka menghitung naik)
        var heroItems = [
            ['', r.jumlahPenduduk, '', 'Penduduk'],
            ['', r.kk, '', 'Kepala Keluarga'],
            ['', r.jaga, '', 'Jaga'],
            ['', r.luasWilayah, ' ha', 'Luas Wilayah']
        ];
        $('heroData').innerHTML = heroItems.map(function (r) {
            return '<a href="#administrasi" class="hd"><span class="em">' + r[0] + '</span>' +
                '<b data-n="' + r[1] + '" data-s="' + r[2] + '">0' + r[2] + '</b><small>' + r[3] + '</small></a>';
        }).join('');
        document.querySelectorAll('#heroData b').forEach(function (el) {
            var target = +el.dataset.n, suf = el.dataset.s;
            var step = Math.max(1, Math.ceil(target / 50)), n = 0;
            var t = setInterval(function () {
                n = Math.min(target, n + step);
                el.textContent = fmt(n) + suf;
                if (n >= target) clearInterval(t);
            }, 25);
        });

        // Sejarah desa
        $('sejarahIsi').innerHTML = d.sejarah.map(function (x, i) {
            return '<div class="kartu sj reveal"><div class="sj-no">' + (i + 1) + '</div>' +
                '<div><h3>' + x.judul + '</h3><p>' + x.isi + '</p></div></div>';
        }).join('');
        document.querySelectorAll('#sejarahIsi .reveal').forEach(function (el) { obs.observe(el); });

        // Galeri tempat (slider card highlight, tanpa ujung / infinite)
        var track = $('galeriTempat'), n = d.tempat.length;
        var kartu = function (t, clone) {
            var foto = t.foto
                ? '<img src="' + t.foto + '" alt="' + (clone ? '' : t.nama) + '" loading="lazy" draggable="false">'
                : '<div class="foto-kosong"><span>Foto belum tersedia</span></div>';
            return '<div class="kartu tempat slide"' + (clone ? ' aria-hidden="true"' : '') + '><div class="foto">' + foto + '</div>' +
                '<div class="tempat-isi"><h3>' + t.nama + '</h3>' + (t.ket ? '<p>' + t.ket + '</p>' : '') + '</div></div>';
        };
        // 3 salinan: [klon][asli][klon]. Posisi selalu dikembalikan ke salinan tengah secara diam-diam.
        track.innerHTML = [0, 1, 2].map(function (k) {
            return d.tempat.map(function (t) { return kartu(t, k !== 1); }).join('');
        }).join('');
        track.querySelectorAll('img').forEach(function (im) {
            im.addEventListener('error', function () {
                im.parentElement.innerHTML = '<div class="foto-kosong"><span>Foto tidak ditemukan</span></div>';
            });
        });
        var slides = track.querySelectorAll('.slide'), dots = $('dotsTempat'), aktif = -1;
        dots.innerHTML = d.tempat.map(function (t, i) {
            return '<button aria-label="' + t.nama + '" data-i="' + i + '"></button>';
        }).join('');
        function posisi(i) {
            var el = slides[i];
            return el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2;
        }
        function geser(i, langsung) {
            i = Math.max(0, Math.min(slides.length - 1, i));
            if (langsung) {
                track.style.scrollSnapType = 'none';
                track.scrollLeft = posisi(i);
                void track.offsetWidth;
                track.style.scrollSnapType = '';
                tandai();
            } else {
                track.scrollTo({ left: posisi(i), behavior: 'smooth' });
            }
        }
        function tandai() {
            var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
            slides.forEach(function (el, i) {
                var dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
                if (dist < bd) { bd = dist; best = i; }
            });
            if (best === aktif) return;
            aktif = best;
            var nyata = best % n;
            slides.forEach(function (el, i) { el.classList.toggle('sorot', i === best); });
            dots.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('aktif', i === nyata); });
            $('slNo').textContent = (nyata + 1) + ' / ' + n;
        }
        var tick = false, idle = null, down = false, moved = false;
        function normalisasi() {
            if (down) return;
            if (aktif < n || aktif >= 2 * n) geser(aktif % n + n, true);
        }
        track.addEventListener('scroll', function () {
            if (!tick) {
                tick = true;
                requestAnimationFrame(function () { tick = false; tandai(); });
            }
            clearTimeout(idle);
            idle = setTimeout(normalisasi, 160);
        });
        $('slPrev').addEventListener('click', function () { geser(aktif - 1); });
        $('slNext').addEventListener('click', function () { geser(aktif + 1); });
        dots.addEventListener('click', function (e) {
            if (e.target.dataset.i === undefined) return;
            var target = +e.target.dataset.i;
            geser(Math.floor(aktif / n) * n + target);
        });
        slides.forEach(function (el, i) {
            el.addEventListener('click', function () { if (!moved && i !== aktif) geser(i); });
        });
        track.setAttribute('tabindex', '0');
        track.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') { e.preventDefault(); geser(aktif + 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); geser(aktif - 1); }
        });
        // seret dengan mouse (desktop)
        var sx = 0, sl = 0;
        track.addEventListener('mousedown', function (e) {
            down = true; moved = false; sx = e.pageX; sl = track.scrollLeft;
        });
        window.addEventListener('mousemove', function (e) {
            if (!down) return;
            var dx = e.pageX - sx;
            if (Math.abs(dx) > 5) { moved = true; track.classList.add('seret'); }
            if (moved) track.scrollLeft = sl - dx;
        });
        window.addEventListener('mouseup', function () {
            if (!down) return;
            down = false;
            track.classList.remove('seret');
            if (moved) geser(aktif);
        });
        window.addEventListener('resize', function () { geser(aktif < 0 ? n : aktif, true); });
        // mulai dari kartu pertama di salinan tengah
        setTimeout(function () { geser(n, true); }, 0);
        window.addEventListener('load', function () { geser(aktif < 0 ? n : aktif, true); });

        // Profil
        var baris = function (obj) {
            return Object.keys(obj).map(function (k) {
                return '<div class="baris"><span>' + k + '</span><span>' + obj[k] + '</span></div>';
            }).join('');
        };
        var profil = {}; for (var k in d.profil) profil[k] = d.profil[k];
        profil['Luas Wilayah'] = fmt(r.luasWilayah) + ' ha';
        $('profilDesa').innerHTML = baris(profil);

        // ---- Pemilih jaga + render hortikultura & peternakan ----
        var f1 = function (n) { return n.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); };
        // ambil nilai satu jenis; jg < 0 = semua jaga (dijumlah)
        var ambil = function (item, key, jg) {
            if (jg >= 0) return item.jaga[jg][key];
            return item.jaga.reduce(function (a, x) { return a + x[key]; }, 0);
        };
        var labelJaga = function (jg) { return jg < 0 ? 'Semua Jaga' : d.namaJaga[jg]; };
        function pilihJaga(id, cb) {
            var box = $(id);
            box.innerHTML = '<span class="jp-label">Tampilkan:</span>' +
                ['Semua Jaga'].concat(d.namaJaga).map(function (nm, i) {
                    return '<button class="chip' + (i === 0 ? ' aktif' : '') + '" data-jg="' + (i - 1) + '">' + nm + '</button>';
                }).join('');
            box.addEventListener('click', function (e) {
                var bt = e.target.closest('button[data-jg]');
                if (!bt) return;
                box.querySelectorAll('button').forEach(function (x) { x.classList.remove('aktif'); });
                bt.classList.add('aktif');
                cb(+bt.dataset.jg);
            });
        }
        var bar = function (id, rows, fmtFn, satuan) {
            var mx = Math.max.apply(null, rows.map(function (r) { return r.v; })) || 1;
            $(id).innerHTML = rows.map(function (r) {
                return '<div class="bt"><div class="bt-h"><span>' + r.nama + '</span><span>' + fmtFn(r.v) + ' ' + satuan + '</span></div>' +
                    '<div class="bt-bar"><i style="width:' + Math.max(2, Math.round(r.v / mx * 100)) + '%"></i></div></div>';
            }).join('');
        };

        var hort = d.hortikultura;
        function renderHort(jg) {
            var sum = function (k) { return hort.reduce(function (a, j) { return a + ambil(j, k, jg); }, 0); };
            $('tbPenduduk').innerHTML = hort.map(function (j) {
                return '<tr><td><b>' + j.jenis + '</b></td><td>' + fmt(ambil(j, 'populasi', jg)) + '</td><td>' +
                    fmt(ambil(j, 'panen', jg)) + '</td><td><b>' + f1(ambil(j, 'produksi', jg)) + '</b></td></tr>';
            }).join('');
            $('tfPenduduk').innerHTML = '<tr><td>Total ' + labelJaga(jg) + '</td><td>' + fmt(sum('populasi')) + '</td><td>' +
                fmt(sum('panen')) + '</td><td>' + f1(sum('produksi')) + '</td></tr>';
            $('jdlPop').textContent = 'Populasi Tanaman per Jenis · ' + labelJaga(jg);
            $('jdlProd').textContent = 'Produksi per Jenis (ton) · ' + labelJaga(jg);
            bar('barPenduduk', hort.map(function (j) { return { nama: j.jenis, v: ambil(j, 'populasi', jg) }; }), fmt, 'ha');
            bar('barProduksi', hort.map(function (j) { return { nama: j.jenis, v: ambil(j, 'produksi', jg) }; }), f1, 'ton');
        }
        pilihJaga('jgHort', renderHort);
        renderHort(-1);

        var tn = d.ternak;
        function renderTernak(jg) {
            var sj = function (k) { return tn.reduce(function (a, j) { return a + ambil(j, k, jg); }, 0); };
            $('tbTernak').innerHTML = tn.map(function (j) {
                var jt = ambil(j, 'jantan', jg), bt = ambil(j, 'betina', jg);
                return '<tr><td><b>' + j.jenis + '</b></td><td>' + fmt(jt) + '</td><td>' + fmt(bt) + '</td><td><b>' + fmt(jt + bt) + '</b></td></tr>';
            }).join('');
            $('tfTernak').innerHTML = '<tr><td>Total ' + labelJaga(jg) + '</td><td>' + fmt(sj('jantan')) + '</td><td>' + fmt(sj('betina')) + '</td><td>' + fmt(sj('jantan') + sj('betina')) + '</td></tr>';
            $('jdlTernak').textContent = 'Populasi Ternak per Jenis · ' + labelJaga(jg);
            bar('barTernak', tn.map(function (j) { return { nama: j.jenis, v: ambil(j, 'jantan', jg) + ambil(j, 'betina', jg) }; }), fmt, 'ekor');
        }
        pilihJaga('jgTernak', renderTernak);
        renderTernak(-1);

        // Penggunaan lahan (donut)
        var acc = 0, stops = [];
        d.lahan.forEach(function (x) {
            var p = x.persen;
            stops.push(x.warna + ' ' + acc + '% ' + (acc + p) + '%');
            acc += p;
        });
        $('donut').style.background = 'conic-gradient(' + stops.join(',') + ')';
        $('luasTotal').textContent = fmt(d.luasTotal);
        $('legendaLahan').innerHTML = d.lahan.map(function (x) {
            return '<li><i style="background:' + x.warna + '"></i><span>' + x.nama + '</span><b>' + fmt(x.ha) + ' ha · ' + x.persen + '%</b></li>';
        }).join('');

        // Tab
        var tombol = document.querySelectorAll('[data-tab]');
        tombol.forEach(function (b) {
            b.addEventListener('click', function () {
                tombol.forEach(function (x) { x.classList.remove('aktif'); });
                document.querySelectorAll('.tab-isi').forEach(function (x) { x.classList.remove('aktif'); });
                b.classList.add('aktif');
                $(b.dataset.tab).classList.add('aktif');
            });
        });
    })();

    // PETA (Google Satelit)
    if (typeof L !== 'undefined') {
        var pusat = [1.5095463, 125.0403341]; // Kantor Hukum Tua Desa Pinilih

        var satelit = L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
            maxZoom: 20, attribution: '&copy; Google'
        });
        var hybrid = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
            maxZoom: 20, attribution: '&copy; Google'
        });
        var biasa = L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
            maxZoom: 20, attribution: '&copy; Google'
        });

        var map = L.map('map', { center: pusat, zoom: 17, layers: [satelit] });

        L.control.layers({
            'Satelit': satelit,
            'Satelit + Label': hybrid,
            'Peta Biasa': biasa
        }).addTo(map);

        L.marker(pusat).addTo(map)
            .bindPopup('<b>Kantor Hukum Tua Desa Pinilih</b><br>Kec. Dimembe, Minahasa Utara')
            .openPopup();
    }
});