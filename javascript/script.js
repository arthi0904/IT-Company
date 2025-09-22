const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav ul');

toggle.addEventListener('click', () => {
  menu.classList.toggle('active');
});



const slides = document.querySelectorAll(".slides img");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
let index = 0;

// Show current slide
function showSlide(n) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    slide.style.display = "none";
    if (i === n) {
      slide.classList.add("active");
      slide.style.display = "block";
    }
  });
}

// Next button click
next.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});

// Prev button click
prev.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});

// Auto slide every 5 sec
setInterval(() => {
  index = (index + 1) % slides.length;
  showSlide(index);
}, 5000);

// First slide load
showSlide(index);




