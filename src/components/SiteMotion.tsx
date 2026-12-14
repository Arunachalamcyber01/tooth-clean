"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Smooth scrolling (Lenis) + scroll-reveal animations, synced with GSAP. */
export default function SiteMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    const raf = (time: number) => lenis?.raf(time * 1000);

    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      // in-page anchor links go through Lenis
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
        a.addEventListener("click", (e) => {
          const id = a.getAttribute("href");
          if (!id || id === "#") return;
          const target = document.querySelector(id) as HTMLElement | null;
          if (target) {
            e.preventDefault();
            lenis?.scrollTo(target, { offset: -70 });
          }
        })
      );
    }

    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60, rotateX: 10, transformPerspective: 1000 },
          { opacity: 1, y: 0, rotateX: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }
        );
      });
      gsap.utils.toArray<HTMLElement>(".stagger").forEach((group) => {
        gsap.fromTo(
          group.children,
          { opacity: 0, y: 50, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: group, start: "top 85%", once: true } }
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const raw = el.dataset.count || "";
        const num = parseFloat(raw.replace(/,/g, ""));
        if (isNaN(num)) return;
        const suffix = raw.replace(/[\d.,]/g, "");
        const decimals = raw.includes(".") ? 1 : 0;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: num,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = obj.v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
          },
        });
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, []);

  return null;
}
