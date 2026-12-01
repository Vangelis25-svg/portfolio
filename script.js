const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(function (section) {
  revealObserver.observe(section);
});
const words = ["future cybersecurity pro", "networking enthusiast", "web developer"];
const typedText = document.getElementById("typed-text");

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function type() {
  const currentWord = words[wordIndex];

  if (deleting) {
    letterIndex--;
  } else {
    letterIndex++;
  }

  typedText.textContent = currentWord.substring(0, letterIndex);

  let speed = deleting ? 50 : 100;

  if (!deleting && letterIndex === currentWord.length) {
    deleting = true;
    speed = 1500;
  } else if (deleting && letterIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(type, speed);
}

type();
const themeBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeBtn.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});
document.querySelectorAll(".tilt").forEach(function (card) {
  card.addEventListener("mousemove", function (event) {
    const box = card.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;

    const rotateY = (x / box.width - 0.5) * 20;
    const rotateX = (0.5 - y / box.height) * 20;

    card.style.transform =
      "perspective(600px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(1.03)";
  });

  card.addEventListener("mouseleave", function () {
    card.style.transform = "perspective(600px) rotateX(0) rotateY(0) scale(1)";
  });
});
const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    statusText.textContent = "Please fill in all fields.";
    statusText.style.color = "#f87171";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    statusText.textContent = "Please enter a valid email address.";
    statusText.style.color = "#f87171";
    return;
  }

  statusText.textContent = "Thanks, " + name + "! Your message has been received.";
  statusText.style.color = "#4ade80";
  form.reset();
});
document.getElementById("year").textContent = new Date().getFullYear();

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
  });
});