(() => {
  const SRC = "https://www.youtube-nocookie.com/embed/L0yz1CxpqFk?autoplay=1&rel=0";
  const modal = document.getElementById("video-modal");
  const openBtn = document.getElementById("video-btn");
  const closeBtn = document.getElementById("video-close");

  function open() {
    // only load the player once the pop-up is open
    document.getElementById("video-frame").src = SRC;
    modal.hidden = false;
    closeBtn.focus();
  }

  function close() {
    if (modal.hidden) return;
    // swap in an empty iframe, which unloads the player and stops the sound
    const old = document.getElementById("video-frame");
    const blank = old.cloneNode(false);
    blank.removeAttribute("src");
    old.replaceWith(blank);
    modal.hidden = true;
    openBtn.focus();
  }

  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", e => { if (e.target === modal) close(); });

  // capture phase, so the arrow keys don't move View 3 behind the pop-up
  window.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") e.stopImmediatePropagation();
  }, true);
})();
