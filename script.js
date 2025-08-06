function show() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.querySelector("#main").style.transform
      ? "transform"
      : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}

show();

// Rotate #bottle on scroll
gsap.to("#bottle", {
  rotate: -15,
  scrollTrigger: {
    trigger: "#bottle",
    scroller: "#main",
    start: "top 5%",
    end: "top -416%",
    scrub: true,
    pin: true,
  },
});

// Scale #bottle on scroll
gsap.to("#bottle", {
  scale: 0.5,
  scrollTrigger: {
    trigger: "#page5 h1",
    scroller: "#main",
    start: "top 430%",
    end: "top -430%",
    scrub: true,
    pin: true,
  },
});

// Timeline animations for intro
const t1 = gsap.timeline();
t1.from("#main #page1_dog_image", {
  opacity: 0,
  duration: 1,
  scale: 0.1,
  ease: "power1.out",
});

t1.from("#bottle", {
  opacity: 0,
  duration: 1,
  scale: 0.2,
  ease: "power1.out",
});

t1.from("#nav_top > button", {
  xPercent: 200, // Fixed typo here
  duration: 1,
  ease: "power1.out",
});

// Animate button on page2_part1 when scrolled into view
gsap.from("#page2_part1 > button", {
  scrollTrigger: {
    trigger: "#page2_part1 > button",
    scroller: "#main",
    start: "top 70%",
  },
  xPercent: -300, // Fixed typo here
  duration: 1,
  ease: "power1.out",
});

// Animate button on page6_part6 when page6_part2's button is scrolled into view
gsap.from("#page6_part6 > button", {
  scrollTrigger: {
    trigger: "#page6_part2 > button",
    scroller: "#main",
    start: "top 70%",
  },
  xPercent: 600, // Fixed typo here
  duration: 1,
  ease: "power1.out",
});
