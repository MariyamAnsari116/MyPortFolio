// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.onclick = () => {
  navLinks.classList.toggle("show");
};

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(r => {
    const top = r.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      r.classList.add("active");
    }
  });

  // Active nav link
  document.querySelectorAll("section").forEach(sec => {
    const id = sec.getAttribute("id");
    const link = document.querySelector(`a[href="#${id}"]`);
    if (
      sec.offsetTop <= window.scrollY + 150 &&
      sec.offsetTop + sec.offsetHeight > window.scrollY + 150
    ) {
      document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
      if (link) link.classList.add("active");
    }
  });
});

// Modals
function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

