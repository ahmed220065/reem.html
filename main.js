// Dark / Light Mode
const toggle = document.getElementById("themeToggle");
const body = document.body;
let dark = true;

toggle.onclick = () => {
  dark = !dark;
  body.classList.toggle("light");

  toggle.innerHTML = dark
    ? '<i class="fa-solid fa-moon"></i>'
    : '<i class="fa-solid fa-sun"></i>';

  toggle.style.transform = "rotate(360deg)";
  setTimeout(() => toggle.style.transform = "rotate(0)", 300);
};

// 3D Hover Effect
document.querySelectorAll(".skill").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    const rx = (y / r.height - 0.5) * 20;
    const ry = (x / r.width - 0.5) * -20;

    card.style.transform =
      `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});

console.log("Portfolio Ready 🚀");
