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
    "Heyyo! Call me Baron or Rons. I\u00a0build Adobe Commerce storefronts, harden enterprise code and put AI to work on the jobs nobody wants.",

  introDetail:
    "Magento 2, Hyvä and React are where I grew up. AI is where I'm heading: my agents already patch real security flaws and ship real code, and I want AI engineering at the heart of what I do next. Whatever the stack, it starts the same way: find out what people actually need, then ship something that clears the bar.",

  /**
   * Longer About copy. Each paragraph has a short label that is shown next to
   * it in brackets, e.g. "(Now)".
   */
  about: [
    {
      label: "Now",
      text: "These days I wear two hats. At Scandiweb, I'm back as a freelance Senior Web Developer in the Service Cloud team, working from Jakarta, Indonesia, with colleagues in Riga, Latvia. At PT Freeport Indonesia, I've helped move 500+ repositories off Azure DevOps onto GitHub and built an AI workflow that hunts down security flaws and patches them for the whole MIS team.",
    },
    {
      label: "Before",
      text: "I earned my B.Cs. in Software Engineering at the University Technology of Malaysia, then spent two years as an e-commerce developer at Scandiweb, followed by a three-month stint building websites in Tokyo. Most days meant wiring up third-party apps through APIs, turning designs into pixel-perfect interfaces and squeezing more speed out of every page. The details are where I live.",
    },
    {
      label: "Off screen",
      text: "Studying abroad taught me that a wide, diverse network is one of the best investments you can make, so I threw myself into the student community. Away from the keyboard you'll find me on a badminton court two or three times a week; I even snatched a runner-up finish in a university tournament.",
    },
    {
      label: "Drive",
      text: "I'm at my best when I'm learning something new and beating the brief. At university that meant holding a GPA above 3.5 and making the dean's list every semester while running the IT division of the Overseas Indonesian Students' Association Alliance (OISAA), a non-profit. The faculty then named me its best international student of 2022, a moment I still smile about.",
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
    lead: "Senior engineer, Adobe- and Hyvä-certified,",
    trail: "based in Jakarta, Indonesia.",
    /** Short list beside the photo, numbered "01/". Keep to three or four. */
    focusAreas: ["Adobe Commerce", "DevSecOps", "AI automation"],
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
