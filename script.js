/* ===== Invitation Card Site – Shared Script ===== */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- Upload Image Preview ---------- */
  const fileInputs = document.querySelectorAll(".card-upload");

  fileInputs.forEach(function (input) {
    input.addEventListener("change", function (e) {
      const file = e.target.files[0];
      if (!file) return;

      // Find the card tile this input belongs to
      const cardTile = input.closest(".card-tile");
      if (!cardTile) return;

      const img = cardTile.querySelector(".card-image-wrapper img");
      if (!img) return;

      const reader = new FileReader();
      reader.onload = function (ev) {
        img.src = ev.target.result;
        img.alt = "Uploaded card image";
      };
      reader.readAsDataURL(file);
    });
  });

  /* ---------- Modal / Lightbox ---------- */
  const modal = document.getElementById("preview-modal");
  if (!modal) return; // Only event pages have the modal

  const modalImg = modal.querySelector(".modal-image");
  const modalClose = modal.querySelector(".modal-close");
  const previewBtns = document.querySelectorAll(".btn-preview");

  // Open modal with the correct image
  previewBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const cardTile = btn.closest(".card-tile");
      if (!cardTile) return;

      const img = cardTile.querySelector(".card-image-wrapper img");
      if (!img) return;

      modalImg.src = img.src;
      modalImg.alt = img.alt || "Card preview";
      modal.classList.add("active");
      document.body.style.overflow = "hidden";

      // Focus the close button for accessibility
      modalClose.focus();
    });
  });

  // Close modal – X button
  modalClose.addEventListener("click", function () {
    closeModal();
  });

  // Close modal – click outside image
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close modal – Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
});
