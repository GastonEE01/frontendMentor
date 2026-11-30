import localFont from "next/font/local"

export const dmSans = localFont({
  src: [
    { path: "./assets/fonts/DM_Sans/static/DMSans-Light.ttf", weight: "300" },
    { path: "./assets/fonts/DM_Sans/static/DMSans-Medium.ttf", weight: "500" },
    { path: "./assets/fonts/DM_Sans/static/DMSans-SemiBold.ttf", weight: "600" },
    { path: "./assets/fonts/DM_Sans/static/DMSans-SemiBoldItalic.ttf", weight: "600", style: "italic" },
    { path: "./assets/fonts/DM_Sans/static/DMSans-Bold.ttf", weight: "700" },
  ],
});

export const bricolage = localFont({
  src: "./assets/fonts/Bricolage_Grotesque/static/BricolageGrotesque-Bold.ttf",
  weight: "700",
});