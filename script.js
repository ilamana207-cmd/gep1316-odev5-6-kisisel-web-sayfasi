// 1) Açık / koyu mod
const temaButonu = document.getElementById("temaButonu");
let koyuModAcik = false;

// [KENDİ CÜMLELERİNLE YAZ] Butona basılınca açık ve koyu mod arasında geçiş yapar.
function temaDegistir() {
  koyuModAcik = !koyuModAcik;
  document.body.classList.toggle("koyu", koyuModAcik);

  if (koyuModAcik) {
    temaButonu.textContent = "Açık moda geç";
  } else {
    temaButonu.textContent = "Koyu moda geç";
  }
}
temaButonu.addEventListener("click", temaDegistir);

// 2) Form kontrolü
const iletisimFormu = document.getElementById("iletisimFormu");
const formMesaji = document.getElementById("formMesaji");

// [KENDİ CÜMLELERİNLE YAZ] Gönderimi durdurur, boş alanları ve e-posta biçimini kontrol eder.
function formuKontrolEt(event) {
  event.preventDefault();

  const ad = document.getElementById("ad").value.trim();
  const eposta = document.getElementById("eposta").value.trim();
  const mesaj = document.getElementById("mesaj").value.trim();
  const epostaKalibi = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (ad === "" || eposta === "" || mesaj === "") {
    formMesaji.textContent = "Lütfen tüm alanları doldurun.";
  } else if (!epostaKalibi.test(eposta)) {
    formMesaji.textContent = "Lütfen geçerli bir e-posta adresi yazın.";
  } else {
    formMesaji.textContent = "Teşekkürler, " + ad + "! Bu bir demo: bilgiler gönderilmedi ve kaydedilmedi.";
    iletisimFormu.reset();
  }
}
iletisimFormu.addEventListener("submit", formuKontrolEt);

// 3) Tasarım fikri sayacı
const fikirButonu = document.getElementById("fikirButonu");
const fikirMesaji = document.getElementById("fikirMesaji");
const fikirSiniri = 10;
let fikirSayisi = 0;

// [KENDİ CÜMLELERİNLE YAZ] Sınıra ulaşılmadıysa sayacı bir artırır ve sonucu gösterir.
function fikirEkle() {
  if (fikirSayisi < fikirSiniri) {
    fikirSayisi = fikirSayisi + 1;
    fikirMesaji.textContent = "Fikir sayısı: " + fikirSayisi + " / " + fikirSiniri;
  }

  if (fikirSayisi === fikirSiniri) {
    fikirMesaji.textContent = "Sınıra ulaştınız: " + fikirSiniri + " / " + fikirSiniri;
  }
}
fikirButonu.addEventListener("click", fikirEkle);
