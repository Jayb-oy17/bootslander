"use strict";

const nav = document.querySelector(".nav");
const btn = document.querySelector(".navToggle");

btn.addEventListener("click", function () {
  nav.classList.toggle("stick");
});
const navs = document.querySelectorAll(".navList");

navs.forEach((button) => {
  button.addEventListener("click", function () {
    nav.classList.remove("stick");
  });
});

// ACTIVE SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navLink");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 70;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("navActive");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("navActive");
    }
  });
});

// STICKY NAV //
const headerSection = document.querySelector(".hero");

const navObserver = new IntersectionObserver(
  function (entries) {
    const [entry] = entries;
    if (!entry.isIntersecting) {
      document.body.classList.add("sticky");
    } else {
      document.body.classList.remove("sticky");
    }
  },
  {
    root: null,
    threshold: 0,
    rootMargin: "-100px",
  }
);

navObserver.observe(headerSection);

// SWIPER JS
const swiperEl = document.querySelector("swiper-container");

const params = {
  injectStyles: [
    `
      .swiper-pagination-bullet {
        width: 10px;
        height: 10px;
        text-align: center;
        line-height: 20px;
        font-size: 12px;
        color: #000;
        opacity: 1;
        background: gray;
      }

      .swiper-pagination-bullet-active {
        color: dimgray;
        background: white;
      }
      `,
  ],
  pagination: {
    clickable: true,
  },
};

Object.assign(swiperEl, params);

// Scroll top button
let scrollTop = document.querySelector(".scroll-top");

function toggleScrollTop() {
  if (scrollTop) {
    window.scrollY > 100
      ? scrollTop.classList.add("active")
      : scrollTop.classList.remove("active");
  }
}
scrollTop.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

window.addEventListener("load", toggleScrollTop);
document.addEventListener("scroll", toggleScrollTop);
