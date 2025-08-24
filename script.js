const welcomeScreen = document.getElementById("welcome");
const moodScreen = document.getElementById("moodSelection");
const playerSection = document.getElementById("playerSection");
const nameInput = document.getElementById("username");
const nameSubmit = document.getElementById("nameSubmit");
const displayName = document.getElementById("displayName");

const songListDiv = document.getElementById("songList");
const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("playPause");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const searchInput = document.getElementById("search");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentSong = null;
let currentIndex = -1;
let isPlaying = false;
let songsData = [];
let moodSongs = [];

// Step 1: Enter Name
nameSubmit.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name) {
    welcomeScreen.classList.add("hidden");
    moodScreen.classList.remove("hidden");
    displayName.textContent = name;
  }
});

// Step 2: Select Mood
document.querySelectorAll(".mood-options button").forEach(btn => {
  btn.addEventListener("click", () => {
    const mood = btn.dataset.mood;
    loadSongsForMood(mood);
    moodScreen.classList.add("hidden");
    playerSection.classList.remove("hidden");
  });
});

// Load songs by mood from JSON
function loadSongsForMood(mood) {
  fetch("songs.json")
    .then(res => res.json())
    .then(songs => {
      songsData = songs;
      // filter songs by mood
      moodSongs = songs.filter(song => song.mood === mood);

      // Reset list
      songListDiv.innerHTML = "";

      moodSongs.forEach((song, index) => {
        const songDiv = document.createElement("div");
        songDiv.classList.add("song");
        songDiv.innerHTML = `
          <img src="${song.cover}" alt="${song.title}">
          <div>
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
          </div>
        `;
        songDiv.dataset.index = index;

        songDiv.addEventListener("click", () => {
          loadSong(song, index);
          playSong();
        });

        songListDiv.appendChild(songDiv);
      });
    });
}

// Load song into player
function loadSong(song, index) {
  currentSong = song;
  currentIndex = index;
  audio.src = song.src;
  cover.src = song.cover;
  title.textContent = song.title;
  artist.textContent = song.artist;
}

// Play / Pause
function playSong() {
  audio.play();
  isPlaying = true;
  playPauseBtn.textContent = "⏸ Pause";
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.textContent = "▶ Play";
}

playPauseBtn.addEventListener("click", () => {
  if (!currentSong) return;
  if (isPlaying) pauseSong(); else playSong();
});

// Prev / Next
prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    loadSong(moodSongs[currentIndex - 1], currentIndex - 1);
    playSong();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < moodSongs.length - 1) {
    loadSong(moodSongs[currentIndex + 1], currentIndex + 1);
    playSong();
  }
});

audio.addEventListener("ended", () => {
  if (currentIndex < moodSongs.length - 1) {
    loadSong(moodSongs[currentIndex + 1], currentIndex + 1);
    playSong();
  } else {
    pauseSong();
  }
});

// Search
searchInput.addEventListener("keypress", e => {
  if (e.key === "Enter") {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) return;

    const songs = document.querySelectorAll(".song");
    let found = false;

    songs.forEach(songDiv => {
      songDiv.classList.remove("highlight");
      if (songDiv.innerText.toLowerCase().includes(query)) {
        songDiv.classList.add("highlight");
        songDiv.scrollIntoView({ behavior: "smooth", block: "center" });
        found = true;
      }
    });

    if (!found) alert("Song not found!");
  }
});
