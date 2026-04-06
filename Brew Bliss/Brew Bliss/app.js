import { animate, inView } from "https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm";

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "100%";
      navLinks.style.left = "0";
      navLinks.style.width = "100%";
      navLinks.style.backgroundColor = "rgba(245, 245, 220, 0.95)";
      navLinks.style.padding = "2rem";
    });
  }

  // Navbar Scroll Effect
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }

  // Parallax Effect for Hero
  const heroBg = document.getElementById("hero-bg");
  if (heroBg) {
    window.addEventListener("scroll", () => {
      const scrollPos = window.scrollY;
      heroBg.style.transform = `translateY(${scrollPos * 0.4}px)`;
    });
  }

  // Scroll Animations using Motion One (Framer Motion for vanilla JS)
  const elements = document.querySelectorAll(".fade-in-up");
  
  elements.forEach((element) => {
    // Reset opacity visually but handled by CSS initially
    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";

    const delayStr = element.getAttribute("data-delay");
    const delay = delayStr ? parseFloat(delayStr) : 0;

    inView(element, (info) => {
      animate(element, { opacity: 1, transform: "translateY(0)" }, {
        duration: 0.8,
        delay: delay,
        easing: [0.25, 0.8, 0.25, 1] // equivalent to cubic-bezier
      });
      // Return true to only animate once
      return true;
    });
  });
});
