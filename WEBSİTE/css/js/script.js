    console.log("JavaScript dosyası bağlandı!");

// Sayfa açıldığında doğrudan karanlık modda başlasın
document.body.classList.add("karanlik");

// ==================================================
// 1. ÖZELLİK: KARANLIK / AÇIK MOD BUTONU
// ==================================================
const modButon = document.querySelector("#mod-buton");

if (modButon !== null) {
    modButon.textContent = "Açık Mod";
}

function modDegistir() {
    document.body.classList.toggle("karanlik");

    if (document.body.classList.contains("karanlik")) {
        modButon.textContent = "Açık Mod";
    } else {
        modButon.textContent = "Karanlık Mod";
    }
}

if (modButon !== null) {
    modButon.addEventListener("click", modDegistir);
}

// ==================================================
// 2. ÖZELLİK: GEZİ EKLEME (index.html için)
// ==================================================
const geziler = [];

const yerKutu = document.querySelector("#yer-kutu");
const fikirKutu = document.querySelector("#fikir-kutu");
const ekleButon = document.querySelector("#ekle-buton");
const geziListesi = document.querySelector("#gezi-listesi");
const uyari = document.querySelector("#uyari");

function metinDuzenle(metin) {
    return metin.trim();
}

function listeyiCiz() {
    if (geziListesi === null) {
        return;
    }

    geziListesi.textContent = "";

    for (let i = 0; i < geziler.length; i++) {
        const yeniEleman = document.createElement("li");
        yeniEleman.textContent = (i + 1) + ". " + geziler[i];
        geziListesi.append(yeniEleman);
    }
}

function geziEkle() {
    const yer = metinDuzenle(yerKutu.value);
    const fikir = metinDuzenle(fikirKutu.value);

    if (yer === "" || fikir === "") {
        uyari.textContent = "Lütfen yer ve fikir alanlarını doldurun.";
        uyari.style.color = "red";
        return;
    }

    uyari.textContent = "";
    geziler.push(yer + " - " + fikir);

    yerKutu.value = "";
    fikirKutu.value = "";

    listeyiCiz();
}

if (ekleButon !== null) {
    ekleButon.addEventListener("click", geziEkle);
}

// ==================================================
// 3. ÖZELLİK: TAKİP ET SAYACI (profil.html için)
// ==================================================
let takipciSayisi = 1420;
let takipEdiliyorMu = false;

const takipButon = document.querySelector("#takip-buton");
const takipciYazi = document.querySelector("#takipci-sayi");

function takipDegistir() {
    if (takipEdiliyorMu === false) {
        takipciSayisi = takipciSayisi + 1;
        takipEdiliyorMu = true;
        takipButon.textContent = "Takip Ediliyor";
        takipButon.style.backgroundColor = "#10e052";
        takipButon.style.color = "#000000";
    } else {
        takipciSayisi = takipciSayisi - 1;
        takipEdiliyorMu = false;
        takipButon.textContent = "+ Takip Et";
        takipButon.style.backgroundColor = "";
        takipButon.style.color = "";
    }

    if (takipciYazi !== null) {
        takipciYazi.textContent = takipciSayisi;
    }
}

if (takipButon !== null) {
    takipButon.addEventListener("click", takipDegistir);
}
```[cite: 8, 9, 10]

Bu kodda:
* `document.body.classList.add("karanlik");` satırı sayesinde site açıldığı anda karanlık mod aktif olur.
* Butonun yazısı da otomatik olarak **"Açık Mod"** şeklinde başlar; tıkladıkça açık/karanlık mod arasında geçiş yapar[cite: 8].
