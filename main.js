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

  // Benefits Animation
  gsap.from(".benefit-card", {
    scrollTrigger: {
      trigger: "#beneficios",
      start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
  });

  // Product Mockup Animation
  gsap.from(".product-mockup", {
    scrollTrigger: {
      trigger: "#recursos",
      start: "top 70%",
    },
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
    ease: "power3.out"
  });

  // Pricing Animation
  gsap.from(".pricing-card", {
    scrollTrigger: {
      trigger: "#planos",
      start: "top 75%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "back.out(1.7)"
  });

  // Testimonials Animation
  gsap.from(".testimonial-card", {
    scrollTrigger: {
      trigger: ".testimonial-card",
      start: "top 85%",
    },
    x: -50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out"
  });

  // CTA Animation
  gsap.from(".cta-button", {
    scrollTrigger: {
      trigger: ".cta-button",
      start: "top 90%",
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
  });
});
