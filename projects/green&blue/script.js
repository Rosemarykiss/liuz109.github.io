 const songs = document.querySelectorAll(".track audio");

songs.forEach((song) => {
  const cover = song.closest(".track").querySelector(".cover-button");
  const playLabel = cover.getAttribute("aria-label");

  cover.addEventListener("click", async () => {
    if (!song.paused) {
      song.pause();
      return;
    }

    songs.forEach((otherSong) => {
      if (otherSong !== song) otherSong.pause();
    });

    try {
      await song.play();
    } catch (error) {
      console.error("Could not play audio:", error);
    }
  });

  song.addEventListener("play", () => {
    cover.setAttribute("aria-label", playLabel.replace("Play ", "Pause "));
  });

  song.addEventListener("pause", () => {
    cover.setAttribute("aria-label", playLabel);
  });
});