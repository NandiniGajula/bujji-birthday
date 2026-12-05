
document.addEventListener('DOMContentLoaded', () => {
  // Find all slides and music controls
  const slides = Array.from(document.querySelectorAll('.slide'));
  const nextButtons = document.querySelectorAll('.next-button');
  const restartButton = document.getElementById('restartButton');

  const song = document.getElementById('birthdayMusic');
  const startButton = document.getElementById('startSurprise');
  const musicButton = document.getElementById('musicButton');

  let current = 0;

  // Show the selected slide
  function showSlide(index) {
    if (slides.length === 0) {
      console.error('No slides found. Check class="slide" in HTML.');
      return;
    }

    current = Math.max(0, Math.min(index, slides.length - 1));

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // Update music button text
  function updateMusicButton() {
    if (!musicButton || !song) return;

    musicButton.innerHTML = song.paused
      ? '♫ <span>Play music</span>'
      : '♫ <span>Pause music</span>';
  }

  // Play birthday music
  async function playMusic() {
    if (!song) {
      console.error('Audio element not found.');
      return false;
    }

    try {
      await song.play();
      updateMusicButton();
      return true;
    } catch (error) {
      console.error('Unable to play music:', error);
      updateMusicButton();
      return false;
    }
  }

  // Next slide buttons
  nextButtons.forEach(button => {
    button.addEventListener('click', () => {
      showSlide(current + 1);
    });
  });

  // Restart the surprise
  if (restartButton) {
    restartButton.addEventListener('click', () => {
      showSlide(0);
    });
  }

  // Start surprise and music together
  if (startButton) {
    startButton.addEventListener('click', async () => {
      const started = await playMusic();

      if (started) {
        startButton.style.display = 'none';
      } else {
        startButton.textContent = 'Please check your birthday song file';
      }
    });
  }

  // Music play/pause button
  if (musicButton && song) {
    musicButton.addEventListener('click', async () => {
      if (song.paused) {
        await playMusic();
      } else {
        song.pause();
        updateMusicButton();
      }
    });
  }

  // Keep the button text synchronized
  if (song) {
    song.addEventListener('play', updateMusicButton);
    song.addEventListener('pause', updateMusicButton);
    song.addEventListener('ended', updateMusicButton);

    song.volume = 0.7;

    // Try autoplay when the page opens.
    // If blocked, the Start Surprise button remains available.
    playMusic().then(started => {
      if (started && startButton) {
        startButton.style.display = 'none';
      }
    });
  }

  // Always open the first slide
  showSlide(0);
});
