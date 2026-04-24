const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

let currentSlide = 0;

function showSlide(index) {
  if (!slides.length) return;

  slides.forEach(slide => {
    slide.classList.remove("active");
  });

  slides[index].classList.add("active");
}

function nextSlide() {
  if (!slides.length) return;

  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  showSlide(currentSlide);
}

function prevSlide() {
  if (!slides.length) return;

  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }

  showSlide(currentSlide);
}

if (nextBtn) {
  nextBtn.addEventListener("click", nextSlide);
}

if (prevBtn) {
  prevBtn.addEventListener("click", prevSlide);
}

setInterval(nextSlide, 5000);

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
}

const form = document.getElementById("formContato");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const mensagem = document.getElementById("mensagem").value;

    const numeroWhatsApp = "5521987554974";

    const texto = `Olá, meu nome é ${nome}. Meu telefone é ${telefone}. ${mensagem}`;

    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");
  });
}