const dockLinks = [...document.querySelectorAll(".dock-item[data-section]")];
const sections = dockLinks
  .map((link) => document.getElementById(link.dataset.section))
  .filter(Boolean);

const setActiveDockItem = (id) => {
  dockLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === id);
  });
};

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

    if (visible) {
      setActiveDockItem(visible.target.id);
    }
  },
  {
    threshold: [0.28, 0.45, 0.65],
    rootMargin: "-18% 0px -45% 0px",
  },
);

sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const heroText = document.querySelector(".hero-marquee span");
const heroArrow = document.querySelector(".hero-arrow");

window.addEventListener(
  "scroll",
  () => {
    const offset = Math.min(window.scrollY, window.innerHeight);

    if (heroText) {
      heroText.style.transform = `translateX(${offset * 0.16}px)`;
      heroText.style.display = "inline-block";
    }

    if (heroArrow) {
      heroArrow.style.transform = `translateY(${offset * 0.08}px) rotate(${offset * 0.02}deg)`;
    }
  },
  { passive: true },
);

if (heroArrow) {
  heroArrow.addEventListener("click", () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  });
}
