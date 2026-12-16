"use client";

// Єдина точка входу GSAP на сайті. Компоненти імпортують gsap, ScrollTrigger
// і useGSAP лише звідси, щоб плагіни були зареєстровані й налаштування спільні.
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(Draggable, InertiaPlugin, ScrollTrigger, SplitText, useGSAP);

// Спільні налаштування руху: тривалість і плавність за замовчуванням.
gsap.defaults({ duration: 0.6, ease: "power2.out" });

// Медіазапити для gsap.matchMedia(): анімуємо лише без prefers-reduced-motion.
export const motionQuery = {
  ok: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  /** A mouse or trackpad (not touch) and motion allowed: for effects that follow the cursor. */
  pointer: "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
} as const;

export { Draggable, gsap, InertiaPlugin, ScrollTrigger, SplitText, useGSAP };
