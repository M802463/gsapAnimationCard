document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrollTrigger)


    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        gsap.to(card, {
            scale: 0.9,
            filter: "blur(5px)",
            scrollTrigger: {
            trigger: card,
            start: "top 15%",
            end: "bottom 15%",
            // markers: true,
            scrub: true
        }
    })
});

});