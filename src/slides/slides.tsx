import type { ReactNode } from "react";
import { MODULE_01 } from "./module-01";
import { MODULE_02 } from "./module-02";
import { MODULE_03 } from "./module-03";
import { PART2_LINKS } from "./part2-links";
import { PART2_IMAGES } from "./part2-images";
import { PART2_FORMS } from "./part2-forms";
import { PART3_CONTAINERS } from "./part3-containers";
import { PART3_SCIENCE } from "./part3-science";

export type SlideDef = {
  title: string;
  /** Number of pages (builds) this slide takes in the course deck. */
  steps: number;
  render: (step: number, n: number) => ReactNode;
};

/** Slides live in one file per course module; append later parts here. */
export const SLIDES: SlideDef[] = [
  ...MODULE_01,
  ...MODULE_02,
  ...MODULE_03,
  ...PART2_LINKS,
  ...PART2_IMAGES,
  ...PART2_FORMS,
  ...PART3_CONTAINERS,
  ...PART3_SCIENCE,
];

/** One entry per page of the deck, so slide URLs stay `?slide=1…N (Part 1 = 1…84)`. */
export const FRAMES = SLIDES.flatMap((slide, index) =>
  Array.from({ length: slide.steps }, (_, step) => ({ slide: index, step })),
);
export const TOTAL_FRAMES = FRAMES.length;
