// Shared interactions for the redesigned pages: photo viewer, experience filters, and research card dialogs.
(() => {
  // ---------- Dialogs: close button, click outside, focus-safe ----------
  const wireDialog = (dialog) => {
    dialog.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => dialog.close()));
    // Clicking the dimmed area outside the content closes the dialog.
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  };

  document.querySelectorAll("[data-dialog]").forEach((opener) => {
    const dialog = document.getElementById(opener.dataset.dialog);
    if (!dialog) return;
    opener.setAttribute("aria-haspopup", "dialog");
    opener.addEventListener("click", () => dialog.showModal());
  });
  document.querySelectorAll(".card-dialog").forEach(wireDialog);

  // ---------- Experience filters ----------
  const list = document.querySelector("[data-filter-list]");
  const chips = document.querySelectorAll(".chip[data-filter]");
  const status = document.querySelector("[data-filter-status]");
  if (list && chips.length) {
    const entries = [...list.querySelectorAll(".entry")];
    const apply = (filter) => {
      let shown = 0;
      entries.forEach((entry) => {
        const match = filter === "all" || entry.dataset.cat === filter;
        entry.hidden = !match;
        if (match) shown += 1;
      });
      list.querySelectorAll(".year-group").forEach((group) => {
        group.hidden = !group.querySelector(".entry:not([hidden])");
      });
      chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.filter === filter)));
      if (status) status.textContent = filter === "all" ? "" : `Showing ${shown} of ${entries.length}`;
    };
    chips.forEach((chip) => chip.addEventListener("click", () => apply(chip.dataset.filter)));
  }

  // ---------- Photo wall viewer ----------
  const viewer = document.querySelector(".lightbox");
  const photos = [...document.querySelectorAll(".wall-item")];
  if (!viewer || !photos.length) return;

  const image = viewer.querySelector(".lightbox-img");
  const count = viewer.querySelector(".lightbox-count");
  const steppers = viewer.querySelectorAll(".lightbox-step");
  let index = 0;

  const show = (next) => {
    index = (next + photos.length) % photos.length;
    const source = photos[index].querySelector("img");
    image.src = photos[index].dataset.full || source.currentSrc || source.src;
    image.alt = source.alt;
    count.textContent = `${index + 1} / ${photos.length}`;
  };

  photos.forEach((photo, i) => {
    photo.setAttribute("aria-label", `Open photo ${i + 1} of ${photos.length}`);
    photo.addEventListener("click", () => {
      show(i);
      viewer.showModal();
    });
  });

  steppers.forEach((button) => {
    button.hidden = photos.length < 2;
    button.addEventListener("click", () => show(index + Number(button.dataset.step)));
  });
  viewer.querySelector(".lightbox-close").addEventListener("click", () => viewer.close());
  wireDialog(viewer);

  viewer.addEventListener("keydown", (event) => {
    if (photos.length < 2) return;
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
})();
