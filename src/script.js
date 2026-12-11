const lightbox= document.querySelector("#lightbox");

const lightbox_img = document.querySelector("#lightbox img");
const lightbox_caption = document.querySelector("#lightbox figcaption");
const images = Array.from(document.querySelectorAll("[data-full-img]"));
const previous_button = document.querySelector("#lightbox .previous");
const next_button = document.querySelector("#lightbox .next");
const close_button = document.querySelector("#lightbox .close");
let current_index = 0;
let clicked_image = null;

lightbox?.addEventListener("click", (evt) => {
  if (evt.target === lightbox) lightbox.close();
});

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  lightbox_img.src = evt.target.dataset.fullImg;
  current_index = images.indexOf(evt.target);
  clicked_image = evt.target;
  lightbox_img.alt = evt.target.alt;
  const caption = evt.target.closest("figure")?.querySelector("figcaption")?.textContent.trim() || "";
  lightbox_caption.textContent = caption;
  lightbox_caption.hidden = !caption;
  lightbox.showModal();
});

const show_image = (index) => {
  current_index = (index + images.length) % images.length;
  const image = images[current_index];
  lightbox_img.src = image.dataset.fullImg;
  lightbox_img.alt = image.alt;
  const caption = image.closest("figure")?.querySelector("figcaption")?.textContent.trim() || "";
  lightbox_caption.textContent = caption;
  lightbox_caption.hidden = !caption;
};

images.forEach((image) => {
  image.setAttribute("role", "button");
  image.setAttribute("tabindex", "0");
  image.setAttribute("aria-label", `Agrandir la photo : ${image.alt}`);
  image.addEventListener("keydown", (evt) => {
    if (evt.key !== "Enter" && evt.key !== " ") return;
    evt.preventDefault();
    lightbox_img.src = image.dataset.fullImg;
    current_index = images.indexOf(image);
    clicked_image = image;
    lightbox_img.alt = image.alt;
    const caption = image.closest("figure")?.querySelector("figcaption")?.textContent.trim() || "";
    lightbox_caption.textContent = caption;
    lightbox_caption.hidden = !caption;
    lightbox.showModal();
  });
});

previous_button?.addEventListener("click", () => show_image(current_index - 1));
next_button?.addEventListener("click", () => show_image(current_index + 1));
close_button?.addEventListener("click", () => lightbox.close());

lightbox?.addEventListener("keydown", (evt) => {
  if (evt.key === "ArrowLeft") show_image(current_index - 1);
  if (evt.key === "ArrowRight") show_image(current_index + 1);
});

lightbox?.addEventListener("close", () => {
  clicked_image?.focus({ preventScroll: true });
  clicked_image = null;
});
