import { Newsreader } from "next/font/google";

// 西文衬线体：站名、学名和数字。中文仍用系统字体（中文网页字体体积太大）
export const latinFont = Newsreader({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-latin",
  display: "swap",
});
