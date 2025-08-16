// start opened manu pages
const iconOpen = document.querySelector(".icon-open i");
const containerPages = document.querySelector(".container-pages");

iconOpen.addEventListener("click", () => {
  containerPages.classList.toggle("showMaun");
});

// chaing header background color
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("sorolled");
  } else {
    header.classList.remove("sorolled");
  }
});

// animation bottom to top
const items = document.querySelectorAll("#item-b-t");

window.onscroll = function () {
  items.forEach((item) => {
    if (window.scrollY >= item.offsetTop + -400) {
      item.classList.add("done-b-t");
    }
  });
};

// فلترة عناصر 'manu'
let filterButtons = document.querySelectorAll(".menu-filters button");
let projectCards = Array.from(document.querySelectorAll(".menu-item"));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // إزالة الكلاس "active" من جميع الأزرار
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    // إضافة الكلاس "active" للزر الذي تم النقر عليه
    button.classList.add("active");

    // الحصول على الفلتر المطلوب
    let filter = button.getAttribute("data-filter");
    console.log(filter);

    // إظهار أو إخفاء بطاقات المشاريع بناءً على الفلتر
    projectCards.forEach((card) => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// عداد تنازلي
const endDate = new Date("2025-08-20T23:59:59").getTime();
const countdown = setInterval(() => {
  const now = new Date().getTime();
  const distance = endDate - now;

  if (distance < 0) {
    clearInterval(countdown);
    document.getElementById("countdown").innerHTML = "Offer Expired!";
    return;
  }

  // حساب الأيام والساعات والدقائق والثواني
  document.querySelectorAll("#days").forEach((el) => {
    el.textContent = Math.floor(distance / (1000 * 60 * 60 * 24));
  });
  document.querySelectorAll("#hours").forEach((el) => {
    el.textContent = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  });
  document.querySelectorAll("#minutes").forEach((el) => {
    el.textContent = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60));
  });
  document.querySelectorAll("#seconds").forEach((el) => { 
    el.textContent = Math.floor((distance % (1000 * 60)) / 1000);
  });
}, 1000);

const track = document.getElementById("testimonial-track");

let index = 0;
const totalSlides = track.children.length;

function updateSlide() {
  track.style.transform = `translateX(-${index * 100}%)`;
}

// تشغيل تلقائي كل 5 ثواني
setInterval(() => {
  index = (index + 1) % totalSlides;
  updateSlide();
}, 5000);

// =========================================================================

const menutrack = document.querySelector('.menu-grid');

let isDown = false;
let startX = 0;
let startScrollLeft = 0;

// ماوس
menutrack.addEventListener('mousedown', (e) => {
  isDown = true;
  startX = e.pageX - menutrack.offsetLeft;
  startScrollLeft = menutrack.scrollLeft;
  menutrack.style.cursor = 'grabbing';
});

menutrack.addEventListener('mouseleave', () => {
  isDown = false;
  menutrack.style.cursor = '';
});

menutrack.addEventListener('mouseup', () => {
  isDown = false;
  menutrack.style.cursor = '';
});

menutrack.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - menutrack.offsetLeft;
  const walk = x - startX; // مقدار السحب
  menutrack.scrollLeft = startScrollLeft - walk;
});

// لمس (موبايل)
menutrack.addEventListener('touchstart', (e) => {
  isDown = true;
  startX = e.touches[0].pageX - menutrack.offsetLeft;
  startScrollLeft = menutrack.scrollLeft;
}, { passive: true });

menutrack.addEventListener('touchend', () => {
  isDown = false;
});

menutrack.addEventListener('touchmove', (e) => {
  if (!isDown) return;
  const x = e.touches[0].pageX - menutrack.offsetLeft;
  const walk = x - startX;
  menutrack.scrollLeft = startScrollLeft - walk;
}, { passive: false });

// =================================================================================

let itemsFiltter = document.querySelectorAll('.offer-item');
let active = 3;
function loadShow(){
  
  itemsFiltter[active].style.transform = `none`;
  itemsFiltter[active].style.zIndex = 1;
  itemsFiltter[active].style.filter = 'none';
  itemsFiltter[active].style.opacity = 1;
  // show after
  let stt = 0;
  for(let i = active + 1; i < itemsFiltter.length; i ++){
      console.log("loadShow");
        stt++;
        itemsFiltter[i].style.transform = `translateX(${120*stt}px) scale(${1 - 0.2*stt}) perspective(16px) rotateY(-1deg)`;
        itemsFiltter[i].style.zIndex = -stt;
        itemsFiltter[i].style.filter = 'blur(5px)';
        itemsFiltter[i].style.opacity = stt > 2 ? 0 : 0.6;
    }
    // show before
     stt = 0;
    for(let i = (active - 1); i >= 0; i --){
        stt++;
        itemsFiltter[i].style.transform = `translateX(${-120*stt}px) scale(${1 - 0.2*stt}) perspective(16px) rotateY(1deg)`;
        itemsFiltter[i].style.zIndex = -stt;
        itemsFiltter[i].style.filter = 'blur(5px)';
        itemsFiltter[i].style.opacity = stt > 2 ? 0 : 0.6;
    }
}
loadShow();
let next = document.getElementById('next');
let prev = document.getElementById('prev');
next.onclick = function(){
   active = active + 1 < itemsFiltter.length ?  active + 1 : active;
   loadShow();
}
prev.onclick = function(){
    active = active - 1 >= 0 ? active -1 : active;
    loadShow();
}

// Toggle dark mode
const toggleModeButton = document.querySelector('.toggle-mode');
toggleModeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleModeButton.textContent = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
});
