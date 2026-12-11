const lightbox = document.querySelector(".image-lightbox");
const images = [...document.querySelectorAll("main img[src]")]
  .filter((image) => !image.closest("a, button"));

if (images.length > 0 && typeof lightbox.showModal === "function") {
  const enlargedImage = new Image();
  const title = lightbox.querySelector(".image-lightbox-title");
  const closeButton = lightbox.querySelector(".image-lightbox-close");
  const navigation = lightbox.querySelector(".image-lightbox-navigation");
  const position = lightbox.querySelector(".image-lightbox-position");
  const viewport = window.visualViewport;
  let currentIndex = 0;
  enlargedImage.draggable = false;
  closeButton.after(enlargedImage);

  function fitToViewport() {
    if (viewport?.scale === 1) {
      lightbox.style.setProperty("--lightbox-viewport-height", `${viewport.height}px`);
    }
  }

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;
    const image = images[currentIndex];
    enlargedImage.alt = image.alt;
    enlargedImage.src = image.currentSrc || image.src;
    title.textContent = image.alt;
    title.hidden = !image.alt.trim();
    position.textContent = `${currentIndex + 1} of ${images.length}`;
  }

  for (const [index, image] of images.entries()) {
    const preview = image.closest("picture") ?? image;
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "image-lightbox-trigger";
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-label", image.alt ? `Enlarge image (${image.alt})` : "Enlarge image");
    preview.before(trigger);
    trigger.append(preview);

    trigger.addEventListener("click", () => {
      showImage(index);
      trigger.focus({ preventScroll: true });
      fitToViewport();
      lightbox.showModal();
    });
  }

  if (images.length > 1) {
    let swipeStart = null;

    navigation.hidden = false;
    navigation.querySelector(".image-lightbox-previous").addEventListener("click", () => showImage(currentIndex - 1));
    navigation.querySelector(".image-lightbox-next").addEventListener("click", () => showImage(currentIndex + 1));

    lightbox.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      event.preventDefault();
      showImage(currentIndex + (event.key === "ArrowLeft" ? -1 : 1));
    });

    enlargedImage.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "touch") return;

      swipeStart = event.isPrimary
        ? { id: event.pointerId, x: event.clientX, y: event.clientY }
        : null;
    });

    enlargedImage.addEventListener("pointercancel", () => {
      swipeStart = null;
    });

    enlargedImage.addEventListener("pointerup", (event) => {
      if (swipeStart?.id !== event.pointerId) return;

      const horizontalDistance = event.clientX - swipeStart.x;
      const verticalDistance = event.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(horizontalDistance) < 40 || Math.abs(horizontalDistance) <= Math.abs(verticalDistance)) return;

      showImage(currentIndex + (horizontalDistance < 0 ? 1 : -1));
    });
  }

  viewport?.addEventListener("resize", () => {
    if (lightbox.open) fitToViewport();
  });

  closeButton.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}
