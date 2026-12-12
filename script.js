const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim() || "Not provided";
  const car = document.getElementById("carModel").value.trim() || "Not provided";
  const service = document.getElementById("serviceType").value;
  const style = document.getElementById("styleChoice").value;
  const extra = document.getElementById("extraMessage").value.trim() || "None";

  const message =
    `Hello Sai Auto Car Seat Covers!%0A%0A` +
    `I would like to enquire about your services.%0A` +
    `Name: ${encodeURIComponent(name)}%0A` +
    `Car: ${encodeURIComponent(car)}%0A` +
    `Interested in: ${encodeURIComponent(service)}%0A` +
    `Preferred style: ${encodeURIComponent(style)}%0A` +
    `Additional details: ${encodeURIComponent(extra)}%0A%0A` +
    `Please share the available options, pricing and fitting details. Thank you!`;

  window.open(`https://wa.me/917620062323?text=${message}`, "_blank", "noopener");
});
