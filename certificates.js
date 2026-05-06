const certificateRevealElements = document.querySelectorAll(".reveal");

const certificateObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                certificateObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

certificateRevealElements.forEach((element, index) => {
    element.style.transitionDelay = `${index * 0.07}s`;
    certificateObserver.observe(element);
});