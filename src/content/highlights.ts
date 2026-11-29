import type { Recognition, Stat, Testimonial } from "./types";

/** "In numbers" band. Every figure comes from the experience and education copy. */
export const stats: Stat[] = [
  {
    value: 15000,
    suffix: "+",
    label: "Vulnerabilities remediated",
    detail: "Across PT Freeport Indonesia's repositories, Critical and High first.",
  },
  {
    value: 500,
    suffix: "+",
    label: "Repositories migrated",
    detail: "From Azure DevOps to GitHub, with their CI/CD pipelines.",
  },
  {
    value: 300,
    suffix: "%",
    label: "More fixes with AI",
    detail: "From a GitHub Copilot workflow that submits fixes on its own.",
  },
  {
    value: 90,
    suffix: "+",
    label: "PageSpeed score",
    detail: "Up from 65+ on a Magento 2 PWA, for mobile and desktop.",
  },
];

export const recognition: Recognition[] = [
  {
    title: "Adobe Certified Expert, Adobe Commerce Developer",
    detail: "Adobe, September 2024 · valid until September 2028",
    tag: "Certification",
    href: "https://certification.adobe.com/credential/verify/125b4f29-7eda-4490-a66b-32d5c9c9e647/linkedin",
  },
  {
    title: "Adobe Certified Expert, Adobe Commerce Front-End Developer",
    detail: "Adobe, April 2025 · valid until September 2028",
    tag: "Certification",
    href: "https://certification.adobe.com/credential/verify/68d9eb90-2463-11f0-9883-42010a40002a/linkedin",
  },
  {
    title: "Hyvä Certified Associate Developer 2026",
    detail: "Hyvä Themes, September 2026",
    tag: "Certification",
    href: "https://www.credly.com/badges/217c5a7d-92ee-4515-9b36-2d562bc155c6/public_url",
  },
  {
    title: "Best International Student 2022",
    detail: "Faculty award, University Technology of Malaysia",
    tag: "Award",
  },
  {
    title: "Dean's List, every semester",
    detail:
      "While maintaining a GPA above 3.5 and leading the IT division of the Overseas Indonesian Students' Association Alliance (OISAA)",
    tag: "Academic",
  },
  {
    title: "Runner-up, university badminton competition",
    detail: "Still on court two to three times a week",
    tag: "Sport",
  },
  {
    title: "Event Director, Computing Test Preparation",
    detail: "International Student Society of Indonesia UTM, 2019–2020",
    tag: "Leadership",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Baron was an outstanding member of our team when he served as the project lead for our PPI Edufest website. His exceptional skills and dedication were noticeable when working in our team, especially in the creation of a very good website that exceeded our expectations. Baron is also known for his diligence as he consistently met the deadlines and ensured the success of our projects. His commitment is remarkable and his work ethic is the key factor that sets him apart from the other team members. Overall, Baron is a very good team player and a friend which would make him an invaluable asset wherever he works.",
    name: "Zafran Akhmadery Arif",
    title: "Secretary-General of PPI Se-Dunia",
    image: {
      src: "/images/testimonials/zafran.webp",
      alt: "Portrait of Zafran Akhmadery Arif",
    },
  },
];
