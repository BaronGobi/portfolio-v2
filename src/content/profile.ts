import type { Social } from "./types";

export const profile = {
  name: "Baron Gobi",
  firstName: "Baron",
  lastName: "Gobi",
  fullName: "Baron Gobi Ramadhan Natanegara",
  nickname: "Rons",
  role: "Full-Stack Web Developer",
  location: "Jakarta, Indonesia",
  email: "barongobirn@gmail.com",

  /** Hero headline. */
  tagline: "Turn imagination into reality on your website.",

  /** Opening paragraph of the About section. */
  intro:
    "Heyyo! Call me Baron or Rons, an Adobe-certified Magento 2 (Adobe Commerce) developer with a huge amount of experience developing both back end and front end using PHP and JS (React).",

  introDetail:
    "Building PHP-based websites and React interfaces is my main weapon. Understanding what users want through requirements elicitation, documenting their needs, planning, designing software system requirements, and meeting their expectations is all in a day's work.",

  /**
   * Longer About copy. Each paragraph has a short label that is shown next to
   * it in brackets, e.g. "(Now)".
   */
  about: [
    {
      label: "Now",
      text: "I'm back at Scandiweb as a Senior Web Developer, working remotely from Jakarta, Indonesia, with the team in Riga, Latvia. Since June 2025 I've also been an Application Infrastructure Engineer at PT Freeport Indonesia, leading its move from Azure DevOps to GitHub and its security remediation work.",
    },
    {
      label: "Before",
      text: "I hold a B.Cs. in Software Engineering from the University Technology of Malaysia. Before rejoining, I spent three months as a website developer in Tokyo, after two years as an e-commerce web developer at Scandiweb. My tasks were mostly about integrating third-party apps, slicing interfaces, and improving website performance. So dealing with APIs for integration, front-end tasks, and paying attention to the details are my daily activities.",
    },
    {
      label: "Off screen",
      text: "Outside of coding, I was actively involved in the community during my undergraduate studies, which made me realize how important broad and diverse connections abroad are as an asset for the future. I also play badminton two to three times a week to stay healthy, and surprisingly managed to secure a runner-up position in one of my university's competitions.",
    },
    {
      label: "Drive",
      text: "Craving something new and achieving more than expected are my big punches. That is what I am always trying to be. As evidence, although maintaining a GPA above 3.5 was hard, I still made the dean's list every semester while leading the IT division of the Overseas Indonesian Students' Association Alliance (OISAA), a non-profit organization. On top of that, I secured an award from the faculty as their best international student of 2022. That was a remarkable journey for me.",
    },
  ],

  /** The large photo in the About section, and the short text laid over it. */
  portrait: {
    src: "/images/profile/rons.webp",
    alt: "Baron Gobi standing in an event hall, wearing a maroon sweater",
    width: 2400,
    height: 2400,
    /**
     * The point of the photo that must stay in view when it is cropped:
     * [x, y], each from 0 (left / top) to 1 (right / bottom). Aim at the face.
     */
    focus: [0.52, 0.2],
    /** The big word across the bottom of the photo. */
    wordmark: "Baron",
    /** One sentence in the top corner; `trail` is the dimmed ending. */
    lead: "Full-Stack Web Developer and certified Magento 2 professional,",
    trail: "based in Jakarta, Indonesia.",
    /** Short list beside the photo, numbered "01/". Keep to three or four. */
    focusAreas: ["Back end", "Front end", "Performance"],
  },

  resume: {
    href: "/Baron-Resume.pdf",
    label: "View Resume (PDF)",
    note: "If you wish to have a copy of my resume, please click below.",
  },

  contact: {
    heading: "Let's chat!",
    prompt: "Are you ready to unlock your dream website?",
  },
} as const;

export const socials: Social[] = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    handle: profile.email,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/barongobirn/",
    handle: "/in/barongobirn",
  },
  {
    label: "GitHub",
    href: "https://github.com/Barongobber",
    handle: "@Barongobber",
  },
];
