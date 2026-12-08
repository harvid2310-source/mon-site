const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("fullname").value.trim();
  const type = document.getElementById("requestType").value;
  const quantity = document.getElementById("quantity").value.trim();
  const products = document.getElementById("products").value.trim();

  const message = [
    "Bonjour, je souhaite faire une demande via la plateforme de commande et de groupage Chine–Douala.",
    "",
    `Nom : ${name}`,
    `Type de demande : ${type}`,
    `Quantité : ${quantity || "Non précisée"}`,
    `Détails : ${products}`
  ].join("\n");

  const whatsappUrl = `https://wa.me/237692191108?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
