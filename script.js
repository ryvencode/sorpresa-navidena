/* elementos */

const elements = {
  surpriseButton: document.getElementById("surpriseButton"),
  intro: document.getElementById("intro"),
  scene: document.getElementById("christmasScene"),
  constellation: document.getElementById("constellation"),

  snowFar: document.getElementById("snowFar"),
  snowNear: document.getElementById("snowNear"),

  music: document.getElementById("backgroundMusic"),
  musicToggle: document.getElementById("musicToggle"),
  musicStatus: document.getElementById("musicStatus"),
  volume: document.getElementById("volumeControl"),
};

/* configuracion */

const MUSIC_PATH = "assets/music/HUMBE - AMOR DE CINE (Visualizer)_mixed.mp3";

const state = {
  sceneStarted: false,
  musicReady: false,
};

/* estrellas */

function createStars() {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < 45; i++) {
    const star = document.createElement("span");

    star.className = "constellation-star";

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 75}%`;

    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.animationDuration = `${2 + Math.random() * 3}s`;

    fragment.appendChild(star);
  }

  elements.constellation.appendChild(fragment);
}

/* la nieve */

function createSnow(container, amount) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < amount; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";

    const size = Math.random() * 4 + 2;
    const duration = Math.random() * 12 + 9;
    const delay = Math.random() * -20;

    flake.style.left = `${Math.random() * 100}%`;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;

    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;

    fragment.appendChild(flake);
  }

  container.appendChild(fragment);
}

/* inicio */

function startExperience() {
  if (state.sceneStarted) return;

  state.sceneStarted = true;

  elements.surpriseButton.disabled = true;

  elements.intro.classList.add("is-hidden");

  window.setTimeout(() => {
    elements.intro.hidden = true;

    elements.scene.classList.add("is-active");

    /*
      la primera carta tendra su tiempito asi le da tiempo a las fotos pa aparecer.
    */

    window.setTimeout(() => {
      elements.scene.classList.add("is-revealed");
    }, 8500);

  }, 750);
}

/* reproductor de musica */

function updateMusicButton(isPlaying) {
  const icon = elements.musicToggle.querySelector("span");

  icon.textContent = isPlaying ? "Ⅱ" : "▶";

  elements.musicToggle.setAttribute(
    "aria-label",
    isPlaying ? "Pausar música" : "Reproducir música"
  );

  elements.musicToggle.setAttribute(
    "aria-pressed",
    String(isPlaying)
  );
}

function initializeMusic() {
  elements.music.src = MUSIC_PATH;
  elements.music.volume = Number(elements.volume.value) / 100;

  elements.music.load();
}

/* control pa  reproducir */

async function toggleMusic() {
  if (elements.music.paused) {
    try {
      await elements.music.play();
    } catch (error) {
      elements.musicStatus.textContent =
        "No se pudo iniciar la música";

      updateMusicButton(false);
    }
  } else {
    elements.music.pause();
  }
}

/* eventos del reproductor pues */

elements.music.addEventListener("canplay", () => {
  state.musicReady = true;
  elements.musicStatus.textContent = "Lista para reproducir";
});

elements.music.addEventListener("error", () => {
  state.musicReady = false;
  elements.musicStatus.textContent = "No se encontró el archivo de música";
});

elements.music.addEventListener("play", () => {
  elements.musicStatus.textContent = "Reproduciendo...";
  updateMusicButton(true);
});

elements.music.addEventListener("pause", () => {
  updateMusicButton(false);

  if (state.musicReady) {
    elements.musicStatus.textContent = "Música pausada";
  }
});

elements.music.addEventListener("ended", () => {
  updateMusicButton(false);
  elements.musicStatus.textContent = "La música ha terminado";
});

elements.musicToggle.addEventListener("click", toggleMusic);

elements.volume.addEventListener("input", () => {
  elements.music.volume = Number(elements.volume.value) / 100;
});

/* inclinate */

function initializeExperience() {
  createStars();

  createSnow(elements.snowFar, 65);
  createSnow(elements.snowNear, 35);

  initializeMusic();

  elements.surpriseButton.addEventListener(
    "click",
    startExperience
  );

  updateMusicButton(false);
}

initializeExperience();