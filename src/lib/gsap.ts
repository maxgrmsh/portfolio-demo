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

// Медіазапити для gsap.matchMedia(). Зі зменшеним рухом (reduce) лишаємо лише проявлення (opacity):
// без зсувів, масштабу, обертання, розкриття clip-path і руху за скролом чи курсором.
export const motionQuery = {
  ok: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  /** A mouse or trackpad (not touch) and motion allowed: for effects that follow the cursor. */
  pointer: "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
} as const;

/** Longest wait for fonts before an entrance starts anyway (the CSS failsafe shows content at 3 s). */
const FONT_WAIT_MS = 1500;

/**
 * Resolves when the fonts of the elements matching `selector` inside `root` have loaded, or after
 * FONT_WAIT_MS so a slow font never blocks the page. Each face is requested explicitly:
 * document.fonts.ready alone resolves before the browser has even asked for a font hidden text needs.
 * Split text measured in a fallback font wraps differently and the words jump when the font arrives.
 */
export function fontsReady(root: HTMLElement, selector: string) {
  const loads = gsap.utils.toArray<HTMLElement>(selector, root).map((node) => {
    const style = getComputedStyle(node);
    const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    return document.fonts.load(font, node.textContent || undefined).catch(() => []);
  });
  return Promise.race([
    Promise.all(loads).then(() => document.fonts.ready),
    new Promise((resolve) => setTimeout(resolve, FONT_WAIT_MS)),
  ]);
}

/**
 * Splits text into words for a word-by-word entrance. Only ordinary spaces split, so &nbsp;
 * ("з AI") never breaks apart; a RegExp delimiter alone drops the spaces, so replaceWith puts them back.
 * Revert the split when the entrance ends: the element gets its original markup back.
 */
export function splitWords(targets: HTMLElement | HTMLElement[]) {
  return SplitText.create(targets, {
    type: "words",
    reduceWhiteSpace: false,
    wordDelimiter: { delimiter: / /, replaceWith: " " },
  });
}

export { Draggable, gsap, InertiaPlugin, ScrollTrigger, SplitText, useGSAP };
