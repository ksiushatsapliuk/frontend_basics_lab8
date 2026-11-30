"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function closeNavigation() {
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

window
  .matchMedia("(min-width: 801px)")
  .addEventListener("change", closeNavigation);

const photoDialog = document.querySelector("#photo-dialog");
const dialogImage = photoDialog.querySelector("img");

document.querySelectorAll("[data-photo]").forEach((button) => {
  button.addEventListener("click", () => {
    dialogImage.src = button.dataset.photo;
    dialogImage.alt = button.querySelector("img").alt;
    photoDialog.showModal();
  });
});

photoDialog.querySelector(".close-dialog").addEventListener("click", () => {
  photoDialog.close();
});

photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) {
    const bounds = photoDialog.getBoundingClientRect();
    const outside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;
    if (outside) photoDialog.close();
  }
});
