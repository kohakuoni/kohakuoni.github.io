// 1. Buka & Tutup Menu
function tukarMenu() {
    let menu = document.getElementById('senaraiMenu');
    menu.classList.toggle('buka');
}

// 2. Tunjuk Mesej Bila Klik Pautan
function tunjukMesej(namaHalaman) {
    let kotak = document.getElementById('kotakMesej');
    kotak.textContent = 'Anda pilih: ' + namaHalaman;
    kotak.style.display = 'block';
}

// 3. Tukar Warna Latar
function tukarWarnaLatar() {
    let warnaSekarang = document.body.style.backgroundColor;
    if (warnaSekarang === 'rgb(240, 248, 255)') {
        document.body.style.backgroundColor = 'white';
    } else {
        document.body.style.backgroundColor = 'aliceblue';
    }
}
