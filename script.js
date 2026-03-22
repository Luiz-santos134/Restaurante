const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".carousel img");

let index = 1;
const slideWidth = slides[0].clientWidth;

track.style.transform = `translateX(${-slideWidth * index}px)`;

function nextSlide() {
  index++;
  track.style.transition = "transform 0.6s ease";
  track.style.transform = `translateX(${-slideWidth * index}px)`;

  if (index === slides.length - 1) {
    setTimeout(() => {
      track.style.transition = "none";
      index = 1;
      track.style.transform = `translateX(${-slideWidth * index}px)`;
    }, 600);
  }
}

setInterval(nextSlide, 3000);

let container = document.querySelector('.main-food-container');
let irDireita = document.querySelector('.arrow.right');
let irEsquerda = document.querySelector('.arrow.left');

function prevSlideMainFood() {
    container.scrollBy({
         left: -4000,
         behavior: 'smooth'
     });
}

function nextSlideMainFood() {
     container.scrollBy({
         left: 4000,
         behavior: 'smooth'
     });
}