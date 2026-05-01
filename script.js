// Navbar active link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

// Counter animation
const counters = document.querySelectorAll(".counter");
let counterStarted = false;

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });

  // Start counter animation when about section appears
  const aboutSection = document.querySelector("#about");
  const aboutTop = aboutSection.offsetTop - 300;

  if (!counterStarted && scrollY >= aboutTop) {
    counterStarted = true;

    counters.forEach((counter) => {
      let target = +counter.getAttribute("data-target");
      let count = 0;

      let speed = target / 80;

      function updateCount() {
        count += speed;

        if (count < target) {
          counter.innerText = Math.floor(count);
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target;
        }
      }

      updateCount();
    });
  }
});

// Contact form submit message
const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message Sent Successfully! 🚀");
  form.reset();
});
