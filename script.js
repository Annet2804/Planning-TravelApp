// Swiper - слайдер;
var swiper = new Swiper(".mySwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 50,
    stretch: 0,
    depth: 100,
    modifier: 1,
    slideShadows: true,
  },
  pagination: {
    el: ".swiper-pagination",
  },
  autoplay: {
    delay: 3000, // затримка між переходами (3 секунди)
    disableOnInteraction: false, // продовжувати автопрокрутку 
  },
});

//  ім'я плану  збереження в localStorage
const tripNameInput = document.getElementById("tripName");
// додати збереження в localStorage
tripNameInput.addEventListener("input", () => {
  localStorage.setItem("currentTripName", tripNameInput.value);
});

// Завантажуємо з localStorage, якщо є
const savedTripName = localStorage.getItem("currentTripName");
if (savedTripName) {
  tripNameInput.value = savedTripName;
}
