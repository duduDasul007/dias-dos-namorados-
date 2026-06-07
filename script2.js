// ==================== MÚSICA ====================
const audio = document.getElementById('ourSong');
const musicBtn = document.getElementById('musicBtn');
let isPlaying = false;

function playMusic() {
    if (audio.paused) {
        audio.play().then(() => {
            isPlaying = true;
            musicBtn.textContent = "⏸️ Pausar Música";
        }).catch(() => {
            alert("Não consegui tocar a música.\nVerifique se o arquivo está em: midia/tudo-aconteceu.mp3");
        });
    } else {
        audio.pause();
        isPlaying = false;
        musicBtn.textContent = "🎵 Ouvir nossa música";
    }
}