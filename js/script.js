/* ===== MUSIK LATAR ===== */
const audio = document.getElementById("bgm");
const btn = document.getElementById("musicBtn");

btn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().then(() => {
      btn.textContent = "🔊 Musik: ON";
      btn.classList.add("on");
    }).catch(() => {});
  } else {
    audio.pause();
    btn.textContent = "🔇 Musik: OFF";
    btn.classList.remove("on");
  }
});

/* ===== VIDEO HERO: sembunyikan bila file tidak ada ===== */
const v = document.querySelector(".hero video");
if (v) {
  v.addEventListener("error", () => v.style.display = "none");
  const src = v.querySelector("source");
  if (src) src.addEventListener("error", () => v.style.display = "none");
}

/* ===== MENU HP ===== */
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const buka = menu.classList.toggle("buka");
    toggle.setAttribute("aria-expanded", buka);
    toggle.innerHTML = buka ? "&#10005;" : "&#9776;";
  });
}

/* ===== FORM KONTAK ===== */
// NOMOR WHATSAPP TUJUAN
// Pakai kode negara tanpa "+" dan tanpa angka 0 di depan.
// Contoh: 0812-3456-7890  ->  "6281234567890"
const WA_NUMBER = "6281385778030";

function buatTeks(d) {
  return [
    "Halo KOPEDIA, saya ingin mengirim pesan.",
    "",
    "Nama: " + d.nama,
    "Email: " + d.email,
    d.telp ? "No. HP: " + d.telp : null,
    "Topik: " + d.topik,
    "Kopi favorit: " + d.kopi,
    "",
    d.pesan
  ].filter(x => x !== null).join("\n");
}

const form = document.getElementById("formKontak");
if (form) {
  const notif = document.getElementById("notif");
  const pesan = document.getElementById("pesan");
  const hitung = document.getElementById("hitung");

  // Aturan validasi tiap kolom: true = valid
  const aturan = {
    nama:   el => el.value.trim().length >= 3,
    email:  el => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()),
    telp:   el => el.value.trim() === "" || /^\+?[0-9]{9,14}$/.test(el.value.trim()),
    topik:  el => el.value !== "",
    pesan:  el => el.value.trim().length >= 10,
    setuju: el => el.checked
  };

  function cek(nama) {
    const el = form.elements[nama];
    const ok = aturan[nama](el);
    el.closest(".field").classList.toggle("salah", !ok);
    el.setAttribute("aria-invalid", !ok);
    return ok;
  }

  // validasi saat keluar kolom, dan hapus error begitu diperbaiki
  Object.keys(aturan).forEach(n => {
    const el = form.elements[n];
    el.addEventListener("blur", () => cek(n));
    el.addEventListener("input", () => { if (el.closest(".field").classList.contains("salah")) cek(n); });
    el.addEventListener("change", () => { if (el.closest(".field").classList.contains("salah")) cek(n); });
  });

  pesan.addEventListener("input", () => { hitung.textContent = pesan.value.length; });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const hasil = Object.keys(aturan).map(cek);
    if (hasil.includes(false)) {
      const pertama = form.querySelector(".field.salah input, .field.salah select, .field.salah textarea");
      if (pertama) pertama.focus();
      notif.classList.remove("tampil");
      return;
    }

    const data = {
      nama: form.nama.value.trim(),
      email: form.email.value.trim(),
      telp: form.telp.value.trim(),
      topik: form.topik.value,
      kopi: form.kopi.value,
      pesan: form.pesan.value.trim(),
      waktu: new Date().toISOString()
    };

    // Buka WhatsApp dengan pesan yang sudah terisi
    const url = "https://wa.me/" + 6281385778030 + "?text=" + encodeURIComponent(buatTeks(data));
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    notif.classList.remove("gagal");
    if (tab) {
      notif.textContent = "Terima kasih, " + data.nama.split(" ")[0] + "! WhatsApp sudah terbuka. Tekan Kirim di sana untuk menyelesaikan.";
      form.reset();
      hitung.textContent = "0";
    } else {
      notif.innerHTML = 'Browser memblokir jendela baru. <a href="' + url + '" target="_blank" rel="noopener" style="text-decoration:underline">Klik di sini untuk membuka WhatsApp</a>.';
      notif.classList.add("gagal");
    }
    notif.classList.add("tampil");
    notif.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}
