const lightbox = document.querySelector(".image-lightbox");
const images = [...document.querySelectorAll("main img[src]")]
  .filter((image) => !image.closest("a, button"));

if (images.length > 0 && typeof lightbox.showModal === "function") {
  const enlargedImage = new Image();
  const closeButton = lightbox.querySelector(".image-lightbox-close");
  const navigation = lightbox.querySelector(".image-lightbox-navigation");
  const position = lightbox.querySelector(".image-lightbox-position");
  let currentIndex = 0;
  navigation.before(enlargedImage);

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;
    const image = images[currentIndex];
    enlargedImage.alt = image.alt;
    enlargedImage.src = image.currentSrc || image.src;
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
      lightbox.showModal();
    });
  }

  if (images.length > 1) {
    navigation.hidden = false;
    navigation.querySelector(".image-lightbox-previous").addEventListener("click", () => showImage(currentIndex - 1));
    navigation.querySelector(".image-lightbox-next").addEventListener("click", () => showImage(currentIndex + 1));

    lightbox.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      event.preventDefault();
      showImage(currentIndex + (event.key === "ArrowLeft" ? -1 : 1));
    });
  }

  closeButton.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}
