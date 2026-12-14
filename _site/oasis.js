const nav = document.querySelector(".site-nav");
const navToggle = document.querySelector(".nav__toggle");
const scrollLinks = document.querySelectorAll(".js-scroll");
const revealNodes = document.querySelectorAll(".reveal");

const heroImage = document.querySelector(".hero__image");
const heroWordmark = document.querySelector(".hero__wordmark");
const heroDemo = document.querySelector(".hero__coming");
const heroActions = document.querySelector(".hero__actions");
const heroWishlist = heroActions?.querySelector(".btn--steam");

if (heroImage && heroWordmark && heroDemo && heroWishlist) {
  const centerWishlist = () => {
    const demoBottom = heroDemo.getBoundingClientRect().bottom;
    const imageBottom = heroImage.getBoundingClientRect().bottom;
    const actions = heroActions.getBoundingClientRect();
    const targetCenter = (demoBottom + imageBottom) / 2;
    const originalCenter = actions.top + actions.height / 2;
    heroWishlist.style.top = `${targetCenter - originalCenter}px`;
  };

  centerWishlist();
  window.addEventListener("resize", centerWishlist);

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(centerWishlist);
    [heroImage, heroWordmark, heroDemo, heroActions].forEach((element) => observer.observe(element));
  }
}

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

scrollLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (document.body.classList.contains("nav-open")) {
      document.body.classList.remove("nav-open");
      if (navToggle) {
        navToggle.setAttribute("aria-expanded", "false");
      }
    }
  });
});

const onScroll = () => {
  if (!nav) {
    return;
  }
  if (window.scrollY > 10) {
    nav.classList.add("is-scrolled");
  } else {
    nav.classList.remove("is-scrolled");
  }
};

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}
