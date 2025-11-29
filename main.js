import './style.css'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Hero Animations
document.addEventListener('DOMContentLoaded', () => {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.to(".hero-element", {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.2,
    delay: 0.2
  });
});
