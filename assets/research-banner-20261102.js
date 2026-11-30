(() => {
  const clips = Array.from(document.querySelectorAll("[data-research-clip]"));
  if (!clips.length) return;

  const showClip = (index) => {
    clips.forEach((clip, clipIndex) => {
      clip.hidden = clipIndex !== index;
      if (clipIndex !== index) clip.pause();
    });
    const active = clips[index];
    active.currentTime = 0;
    const playback = active.play();
    if (playback) playback.catch(() => { active.controls = true; });
  };

  clips.forEach((clip, index) => {
    clip.muted = true;
    clip.loop = false;
    clip.addEventListener("ended", () => showClip((index + 1) % clips.length));
  });
  showClip(0);
})();
