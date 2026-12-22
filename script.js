const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

const W = 800;
const H = 960;

let baslangic = null;

// Çiçeklerin konumları
const cicekler = [
    { x: 260, y: 230, boy: 1.0, acilis: 1 },
    { x: 440, y: 210, boy: 0.9, acilis: 2.5 },
    { x: 350, y: 340, boy: 1.05, acilis: 4 },
    { x: 180, y: 380, boy: 0.75, acilis: 5.5 },
    { x: 530, y: 370, boy: 0.8, acilis: 7 }
];

// Taç yaprakları
function yaprakCiz() {
    const renk = ctx.createLinearGradient(0, -15, 0, -145);

    renk.addColorStop(0, "#680b19");
    renk.addColorStop(0.3, "#a30e26");
    renk.addColorStop(0.65, "#e52d43");
    renk.addColorStop(1, "#8d1025");

    ctx.fillStyle = renk;

    ctx.beginPath();
    ctx.moveTo(0, 0);

    ctx.bezierCurveTo(
        -48, -30,
        -52, -105,
        0, -145
    );

    ctx.bezierCurveTo(
        52, -105,
        48, -30,
        0, 0
    );

    ctx.closePath();
    ctx.fill();

    // Yaprak kenarları
    ctx.strokeStyle = "rgba(255,170,160,0.45)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Yaprak damarları
    ctx.strokeStyle = "rgba(255,190,180,0.38)";
    ctx.lineWidth = 1;

    for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(0, -8);

        ctx.quadraticCurveTo(
            i * 13,
            -65,
            i * 11,
            -115
        );

        ctx.stroke();
    }
}

// Amaryllis çiçeği
function amaryllis(cicek, zaman) {
    const ilerleme = Math.max(
        0,
        Math.min(1, (zaman - cicek.acilis) / 2.5)
    );

    if (ilerleme <= 0) return;

    const acilma = 1 - Math.pow(1 - ilerleme, 3);

    ctx.save();

    ctx.translate(cicek.x, cicek.y);
    ctx.scale(cicek.boy, cicek.boy * acilma);

    // Altı büyük taç yaprağı
    for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate(i * Math.PI / 3);

        yaprakCiz();

        ctx.restore();
    }

    // İç yapraklar
    for (let i = 0; i < 3; i++) {
        ctx.save();

        ctx.rotate(i * Math.PI * 2 / 3 + 0.3);
        ctx.scale(0.58, 0.65);

        yaprakCiz();

        ctx.restore();
    }

    // Çiçeğin merkezi
    const merkez = ctx.createRadialGradient(
        0, -5, 2,
        0, -5, 24
    );

    merkez.addColorStop(0, "#fff0a3");
    merkez.addColorStop(0.4, "#e6a43b");
    merkez.addColorStop(1, "#8c391b");

    ctx.fillStyle = merkez;

    ctx.beginPath();
    ctx.arc(0, -5, 20, 0, Math.PI * 2);
    ctx.fill();

    // Erkek organlar
    ctx.strokeStyle = "#f8d66c";
    ctx.lineWidth = 3;

    for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;

        const ex = Math.cos(a) * 34;
        const ey = -5 + Math.sin(a) * 34;

        ctx.beginPath();
        ctx.moveTo(0, -5);

        ctx.quadraticCurveTo(
            ex / 2,
            ey - 8,
            ex,
            ey
        );

        ctx.stroke();

        ctx.fillStyle = "#ffda69";

        ctx.beginPath();
        ctx.arc(ex, ey, 5, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}

// Yeşil yapraklar
function yesilYaprak(x, y, uzunluk, aci) {
    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(aci);

    const gr = ctx.createLinearGradient(
        0, 0, 0, -uzunluk
    );

    gr.addColorStop(0, "#234d25");
    gr.addColorStop(0.5, "#477b36");
    gr.addColorStop(1, "#8cac56");

    ctx.fillStyle = gr;

    ctx.beginPath();
    ctx.moveTo(0, 0);

    ctx.bezierCurveTo(
        -55, -uzunluk * 0.3,
        -38, -uzunluk * 0.85,
        0, -uzunluk
    );

    ctx.bezierCurveTo(
        38, -uzunluk * 0.85,
        55, -uzunluk * 0.3,
        0, 0
    );

    ctx.fill();

    ctx.strokeStyle = "#a6c77c";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(0, 0);

    ctx.quadraticCurveTo(
        5, -uzunluk / 2,
        0, -uzunluk
    );

    ctx.stroke();

    ctx.restore();
}

// Çiçek sapları
function saplar() {
    ctx.lineCap = "round";

    cicekler.forEach((c, i) => {
        ctx.strokeStyle = "#385c2b";
        ctx.lineWidth = 9;

        ctx.beginPath();
        ctx.moveTo(c.x, c.y + 5);

        ctx.bezierCurveTo(
            c.x + (i - 2) * 15,
            500,
            400 + (i - 2) * 10,
            640,
            400,
            800
        );

        ctx.stroke();
    });
}

// Buketin yeşillikleri
function yesillikler() {
    yesilYaprak(350, 700, 230, -0.6);
    yesilYaprak(440, 720, 250, 0.55);
    yesilYaprak(300, 750, 200, -1);
    yesilYaprak(480, 750, 200, 0.9);
    yesilYaprak(390, 760, 260, 0.1);
}

// Gazete dokulu ambalaj
function ambalaj() {
    const gr = ctx.createLinearGradient(
        180, 650, 600, 940
    );

    gr.addColorStop(0, "#b69a7b");
    gr.addColorStop(0.5, "#e0c6a6");
    gr.addColorStop(1, "#92745b");

    ctx.fillStyle = gr;

    ctx.beginPath();

    ctx.moveTo(170, 640);

    ctx.quadraticCurveTo(
        400, 700, 630, 640
    );

    ctx.lineTo(485, 940);

    ctx.quadraticCurveTo(
        400, 965, 315, 940
    );

    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#745a45";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Gazete yazıları
    ctx.save();

    ctx.beginPath();
    ctx.moveTo(170, 640);
    ctx.lineTo(630, 640);
    ctx.lineTo(485, 940);
    ctx.lineTo(315, 940);
    ctx.closePath();

    ctx.clip();

    ctx.fillStyle = "rgba(65,45,35,0.6)";
    ctx.font = "13px Georgia";

    for (let i = 0; i < 18; i++) {
        ctx.fillText(
            "THE FLOWER JOURNAL • BOTANICAL EDITION",
            190 + (i % 2) * 35,
            700 + i * 15
        );
    }

    ctx.restore();

    // Bordo kurdele
    ctx.strokeStyle = "#681827";
    ctx.lineWidth = 9;

    ctx.beginPath();
    ctx.moveTo(350, 815);

    ctx.quadraticCurveTo(
        400, 785, 450, 815
    );

    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(350, 815);

    ctx.quadraticCurveTo(
        300, 870, 360, 875
    );

    ctx.quadraticCurveTo(
        390, 860, 400, 820
    );

    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(450, 815);

    ctx.quadraticCurveTo(
        500, 870, 440, 875
    );

    ctx.quadraticCurveTo(
        410, 860, 400, 820
    );

    ctx.stroke();
}

// Arka plan yıldızları
const yildizlar = Array.from(
    { length: 100 },
    () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 2 + 1,
        f: Math.random() * 6
    })
);

function arkaPlan(zaman) {
    ctx.fillStyle = "#080606";
    ctx.fillRect(0, 0, W, H);

    yildizlar.forEach(y => {
        ctx.globalAlpha =
            0.3 +
            Math.abs(Math.sin(zaman * 2 + y.f)) * 0.7;

        ctx.fillStyle = "#e8c7a9";

        ctx.beginPath();
        ctx.arc(y.x, y.y, y.r, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;
}

// Ana animasyon
function animasyon(simdi) {
    if (!baslangic) baslangic = simdi;

    const zaman = (simdi - baslangic) / 1000;

    arkaPlan(zaman);

    saplar();
    yesillikler();

    cicekler.forEach(c => {
        amaryllis(c, zaman);
    });

    ambalaj();

    if (zaman > 11) {
        document.body.classList.add("goster");
    }

    requestAnimationFrame(animasyon);
}

// Geri sayım tarihi
const hedef = new Date(
    2026, 11, 23, 0, 0, 0
).getTime();

// Test için 3 saniyelik geri sayım
const bitis = location.hash === "#test"
    ? Date.now() + 3000
    : hedef;

function iki(n) {
    return String(n).padStart(2, "0");
}

let zamanlayici;
let basladi = false;

function guncelle() {
    const kalan = Math.max(
        0,
        Math.ceil((bitis - Date.now()) / 1000)
    );

    const saat = Math.floor(kalan / 3600);
    const dakika = Math.floor(kalan / 60) % 60;
    const saniye = kalan % 60;

    document.getElementById("sure").textContent =
        iki(saat) + ":" +
        iki(dakika) + ":" +
        iki(saniye);

    if (kalan === 0 && !basladi) {
        basladi = true;

        clearInterval(zamanlayici);

        document.body.classList.add("acik");

        baslangic = null;

        requestAnimationFrame(animasyon);
    }
}

zamanlayici = setInterval(guncelle, 250);

guncelle();