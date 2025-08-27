  const AUDIO_URL = "https://www.bensound.com/bensound-music/bensound-romantic.mp3"; // ganti ke path asli file musikmu

  // ====== ELEMEN ======
  const musicBtn = document.getElementById("musicBtn");
  const music   = document.getElementById("bgMusic");
  music.volume  = 0.5;

  let audioLoaded = false;

  // Sesuai pola: button.addEventListener('click', onButtonClick)
  musicBtn.addEventListener('click', onButtonClick);

  function onButtonClick() {
    // Browser butuh gesture: klik pertama kita load & fetch
    if (!audioLoaded) {
      music.load();
      fetchAudioAndPlay();
    } else {
      togglePlayPause();
    }
  }

  function fetchAudioAndPlay() {
    fetch(AUDIO_URL)
      .then(response => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.blob();
      })
      .then(blob => {
        // NOTE: untuk <audio>/<video>, gunakan src = URL.createObjectURL(blob)
        const objectUrl = URL.createObjectURL(blob);
        music.src = objectUrl;
        audioLoaded = true;
        return music.play();
      })
      .then(() => {
        musicBtn.classList.remove("paused"); // animasi berputar jalan
      })
      .catch(e => {
        console.error("Audio playback failed:", e);
        // Fallback: coba set src langsung (jika CORS ok)
        music.src = AUDIO_URL;
        music.play()
          .then(() => musicBtn.classList.remove("paused"))
          .catch(() => musicBtn.classList.add("paused"));
      });
  }

  function togglePlayPause() {
    if (music.paused) {
      music.play()
        .then(() => musicBtn.classList.remove("paused"))
        .catch(err => console.error("Play failed:", err));
    } else {
      music.pause();
      musicBtn.classList.add("paused"); // berhenti berputar
    }
  }
