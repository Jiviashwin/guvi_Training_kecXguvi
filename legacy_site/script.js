document.body.classList.add("js");

const buttons = document.querySelectorAll("[data-scroll]");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.scroll);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        // Optional: Stop observing once revealed
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
);

const revealTargets = document.querySelectorAll(
  ".platform-grid article, .feature, .program-card, .testimonial-grid article, .impact-card, .hero-metrics > div"
);

// Add staggered delays to grid items
const grids = document.querySelectorAll(".platform-grid, .features-grid, .program-grid, .testimonial-grid, .hero-metrics");
grids.forEach((grid) => {
  const children = grid.children;
  Array.from(children).forEach((child, index) => {
    child.style.transitionDelay = `${index * 100}ms`;
    observer.observe(child);
  });
});

// Observe other individual elements
document.querySelectorAll(".impact-card").forEach(el => observer.observe(el));


// Mock Form Submission
const form = document.querySelector(".connect-form");
if (form) {
  const submitBtn = form.querySelector("button");
  submitBtn.addEventListener("click", () => {
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.style.opacity = "0.7";
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = "Request Sent!";
      submitBtn.style.backgroundColor = "#10b981"; // Green
      submitBtn.style.color = "#fff";
      submitBtn.style.opacity = "1";

      setTimeout(() => {
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.style.backgroundColor = "";
        submitBtn.style.color = "";
        submitBtn.disabled = false;
      }, 3000);
    }, 1500);
  });
}
