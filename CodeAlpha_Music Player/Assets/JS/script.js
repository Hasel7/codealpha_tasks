const songImage = document.getElementById("song-image");
const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");
const trackCounter = document.getElementById("track-counter");

const songSlider = document.getElementById("slider-song");
const currentTimeDisplay = document.getElementById("current-time");
const totalDurationDisplay = document.getElementById("total-duration");

const playpauseButton = document.getElementById("playpause-song");
const playpauseIcon = playpauseButton.querySelector("i");
const prevSongButton = document.getElementById("prev-song");
const nextSongButton = document.getElementById("next-song");
const shuffleButton = document.getElementById("shuffle-song");
const repeatButton = document.getElementById("repeat-song");
const repeatBadge = document.getElementById("repeat-badge");

const volumeSlider = document.getElementById("volume-slider");
const muteButton = document.getElementById("mute-btn");
const muteIcon = muteButton.querySelector("i");
const playlistElement = document.getElementById("playlist");
const playlistToggle = document.getElementById("playlist-toggle");
const playlistChevron = document.getElementById("playlist-chevron");

const songs = [
  {
    image: "Assets/Images/pexels-nastya-gold-2149594726-30694611.jpg",
    name: "Matushka Ultrafunk",
    artist: "Phonk",
    audio: "Assets/Music/Matushka Ultrafunk.mp3",
  },
  {
    image: "Assets/Images/rafael-garcin-9RKm_B7igIA-unsplash.jpg",
    name: "Carrusel",
    artist: "Phonk",
    audio: "Assets/Music/0405 (2).MP3.mp3",
  },
];

const audio = document.createElement("audio");
audio.preload = "metadata";

let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let repeatMode = "off"; // "off" | "all" | "one"
let isSeeking = false;
let lastNonZeroVolume = Number(volumeSlider.value) || 0.8;

/** Format seconds as m:ss. */
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/** Update the CSS progress fill on a range input from a 0..1 ratio. */
function setRangeProgress(slider, ratio) {
  const clamped = Math.max(0, Math.min(1, ratio));
  slider.style.setProperty("--progress", `${clamped * 100}%`);
}

/** Sync play/pause button icon and cover animation with playback state. */
function setPlayState(playing) {
  isPlaying = playing;
  playpauseIcon.classList.toggle("fa-circle-play", !playing);
  playpauseIcon.classList.toggle("fa-circle-pause", playing);
  songImage.classList.toggle("is-playing", playing);
  playpauseButton.setAttribute("aria-label", playing ? "Pause" : "Play");
}

function playAudio() {
  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.then(() => setPlayState(true)).catch(() => setPlayState(false));
  } else {
    setPlayState(true);
  }
}

function pauseAudio() {
  audio.pause();
  setPlayState(false);
}

function togglePlay() {
  if (isPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
}

/** Render the clickable tracklist and highlight the active track. */
function renderPlaylist() {
  playlistElement.innerHTML = "";
  songs.forEach((song, index) => {
    const isCurrent = index === currentSongIndex;
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = [
      "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-left transition cursor-pointer",
      isCurrent
        ? "bg-indigo-500/20 text-white ring-1 ring-indigo-400/40"
        : "text-slate-300 hover:bg-white/5 hover:text-white",
    ].join(" ");

    button.innerHTML = `
            <span class="text-xs font-mono w-4 text-slate-400">${index + 1}</span>
            <img src="${song.image}" alt="" class="w-8 h-8 rounded-lg object-cover shrink-0">
            <div class="min-w-0 flex-1">
                <div class="text-sm font-medium truncate">${song.name}</div>
                <div class="text-xs text-slate-400 truncate">${song.artist}</div>
            </div>
            ${isCurrent ? '<i class="fa-solid fa-volume-high text-xs text-indigo-400"></i>' : ""}
        `;

    button.addEventListener("click", () => {
      if (index === currentSongIndex) {
        togglePlay();
      } else {
        loadSong(index, true);
      }
    });

    item.appendChild(button);
    playlistElement.appendChild(item);
  });
}

/** Load a song by index and optionally start playing immediately. */
function loadSong(index, autoPlay = false) {
  currentSongIndex = (index + songs.length) % songs.length;
  const song = songs[currentSongIndex];

  songImage.src = song.image;
  songImage.alt = `${song.name} cover art`;
  songName.innerText = song.name;
  songArtist.innerText = song.artist;
  trackCounter.innerText = `${currentSongIndex + 1} / ${songs.length}`;
  audio.src = song.audio;

  songSlider.value = 0;
  setRangeProgress(songSlider, 0);
  currentTimeDisplay.innerText = "0:00";
  totalDurationDisplay.innerText = "0:00";

  renderPlaylist();

  if (autoPlay) {
    playAudio();
  } else {
    setPlayState(false);
  }
}

function getNextIndex() {
  if (isShuffle && songs.length > 1) {
    let nextIndex = currentSongIndex;
    while (nextIndex === currentSongIndex) {
      nextIndex = Math.floor(Math.random() * songs.length);
    }
    return nextIndex;
  }
  return (currentSongIndex + 1) % songs.length;
}

function updateVolumeUI() {
  const effectiveVolume = audio.muted ? 0 : audio.volume;
  volumeSlider.value = effectiveVolume;
  setRangeProgress(volumeSlider, effectiveVolume);

  muteIcon.classList.remove(
    "fa-volume-xmark",
    "fa-volume-low",
    "fa-volume-high",
  );
  if (effectiveVolume === 0) {
    muteIcon.classList.add("fa-volume-xmark");
  } else if (effectiveVolume < 0.5) {
    muteIcon.classList.add("fa-volume-low");
  } else {
    muteIcon.classList.add("fa-volume-high");
  }
}

function updateRepeatUI() {
  repeatButton.classList.toggle("is-active", repeatMode !== "off");
  repeatBadge.classList.toggle("hidden", repeatMode !== "one");
  const labels = { off: "Repeat: Off", all: "Repeat: All", one: "Repeat: One" };
  repeatButton.title = labels[repeatMode];
  repeatButton.setAttribute("aria-label", labels[repeatMode]);
}

playpauseButton.addEventListener("click", togglePlay);

prevSongButton.addEventListener("click", () => {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  loadSong(currentSongIndex - 1, isPlaying);
});

nextSongButton.addEventListener("click", () => {
  loadSong(getNextIndex(), isPlaying);
});

shuffleButton.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleButton.classList.toggle("is-active", isShuffle);
  shuffleButton.title = isShuffle ? "Shuffle: On" : "Shuffle: Off";
});

repeatButton.addEventListener("click", () => {
  const modes = ["off", "all", "one"];
  repeatMode = modes[(modes.indexOf(repeatMode) + 1) % modes.length];
  updateRepeatUI();
});

songSlider.addEventListener("input", () => {
  isSeeking = true;
  const ratio = Number(songSlider.value) / 100;
  setRangeProgress(songSlider, ratio);
  if (Number.isFinite(audio.duration)) {
    currentTimeDisplay.innerText = formatTime(ratio * audio.duration);
  }
});

songSlider.addEventListener("change", () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (Number(songSlider.value) / 100) * audio.duration;
  }
  isSeeking = false;
});

volumeSlider.addEventListener("input", () => {
  const value = Number(volumeSlider.value);
  audio.volume = value;
  audio.muted = value === 0;
  if (value > 0) {
    lastNonZeroVolume = value;
  }
  updateVolumeUI();
});

muteButton.addEventListener("click", () => {
  if (audio.muted || audio.volume === 0) {
    audio.muted = false;
    audio.volume = lastNonZeroVolume > 0 ? lastNonZeroVolume : 0.8;
  } else {
    lastNonZeroVolume = audio.volume;
    audio.muted = true;
  }
  updateVolumeUI();
});

playlistToggle.addEventListener("click", () => {
  const isHidden = playlistElement.classList.toggle("hidden");
  playlistToggle.setAttribute("aria-expanded", String(!isHidden));
  playlistChevron.classList.toggle("rotate-180", !isHidden);
});

audio.addEventListener("loadedmetadata", () => {
  totalDurationDisplay.innerText = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (isSeeking || !Number.isFinite(audio.duration) || audio.duration <= 0) {
    return;
  }
  const ratio = audio.currentTime / audio.duration;
  songSlider.value = ratio * 100;
  setRangeProgress(songSlider, ratio);
  currentTimeDisplay.innerText = formatTime(audio.currentTime);
});

audio.addEventListener("ended", () => {
  if (repeatMode === "one") {
    audio.currentTime = 0;
    playAudio();
  } else if (isShuffle) {
    loadSong(getNextIndex(), true);
  } else if (currentSongIndex < songs.length - 1) {
    loadSong(currentSongIndex + 1, true);
  } else if (repeatMode === "all") {
    loadSong(0, true);
  } else {
    setPlayState(false);
    audio.currentTime = 0;
    songSlider.value = 0;
    setRangeProgress(songSlider, 0);
    currentTimeDisplay.innerText = "0:00";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.code !== "Space") {
    return;
  }
  const tag = document.activeElement?.tagName;
  if (tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA") {
    return;
  }
  event.preventDefault();
  togglePlay();
});

// Initialize player state on startup
audio.volume = lastNonZeroVolume;
updateVolumeUI();
updateRepeatUI();
loadSong(0, false);
