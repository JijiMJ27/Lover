function toggleMusic() {
    const audio = document.getElementById('loverSong');
    const btn = document.getElementById('playBtn');
    
    if (audio.paused) {
        audio.play();
        btn.innerText = "Pause Music ⏸️";
        btn.style.backgroundColor = "#ff758c";
        btn.style.color = "white";
    } else {
        audio.pause();
        btn.innerText = "Play Our Song 🎵";
        btn.style.backgroundColor = "white";
        btn.style.color = "#ff758c";
    }
}