// Musik latar: tidak diputar otomatis, hanya lewat tombol
const audio = document.getElementById('bgm');
const btn = document.getElementById('musicBtn');
btn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play().then(() => { btn.textContent = '🔊 Musik: ON'; btn.classList.add('on'); }).catch(() => {});
  } else {
    audio.pause(); btn.textContent = '🔇 Musik: OFF'; btn.classList.remove('on');
  }
});
// Jika video tidak tersedia, tampilkan gambar perkebunan sebagai latar
const v = document.querySelector('.hero video');
if (v) {
  v.querySelector('source').addEventListener('error', () => v.style.display = 'none');
  v.addEventListener('error', () => v.style.display = 'none');
}
