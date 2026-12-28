import type { Education, Experience } from "./types";

/** Professional experience, newest first. */
export const workExperience: Experience[] = [
  {
    company: "PT Freeport Indonesia",
    location: "Jakarta, Indonesia",
    positions: [
      { title: "Application Infrastructure Engineer", start: "2025-06", end: null },
    ],
    tasks: [
      "Led the Azure DevOps-to-GitHub migration team: planned the move of 500+ repositories, reported progress, kept deliverables on schedule and established a new CI/CD standard.",
      "Migrated 500+ code repositories with their CI/CD pipelines, using automation scripts to install CI/CD for 300+ applications across IaaS, PaaS and on-premises environments.",
      "Led the GitHub Advanced Security (GHAS) team in remediating 15,000+ vulnerabilities, prioritizing Critical and High severity findings, and delivered regular progress reports to executive management.",
      "Built an AI agentic workflow with GitHub Copilot that automates vulnerability remediation and submits fixes to affected repositories, boosting remediation numbers by 300% and successfully resolving 70% of the vulnerabilities it attempted.",
      "Drove adoption across the PTFI MIS team in Jakarta, running a hands-on workshop for every release and writing AI guidelines for operating the workflow.",
    ],
  },
  {
    company: "Scandiweb",
    location: "Remote · Riga, Latvia",
    positions: [
      { title: "Senior Web Developer (Freelance)", start: "2024-07", end: null },
      { title: "Web Developer", start: "2022-03", end: "2024-02" },
    ],
    tasks: [
      "Rehired on a freelance basis and promoted to Senior Web Developer in the Service Cloud team.",
      "Built a 24/7 AI automation system on a virtual private server that handles code changes end to end, from planning through testing, operated entirely from the Claude mobile app with no computer needed.",
      "Moved a teak furniture retailer's category and product listing pages from Luma to Hyvä (Tailwind CSS, Alpine.js), rebuilding templates, filters, infinite scroll and a subcategory slider to match Figma designs at four breakpoints, from 320px to 1440px, following ADA accessibility practices.",
      "Restyled 100+ content, cart, checkout and account pages for the same retailer, and rebuilt add-to-cart popups, the wishlist and a product gallery with Vimeo video, resolving a conflict between Amasty and Mageplaza extensions.",
      "Wrote a Magento data patch that moved all category and listing pages to the new design on deployment and removed outdated content, then restructured heading tags on the homepage, category and product pages for SEO.",
      "As Web Developer, optimized the React-based ScandiPWA storefront of a Magento 2 (PHP) application, raising Google PageSpeed Insights scores from 65+ to 90+ on both mobile and desktop.",
      "Developed front-end PWA compatibility for third-party Magento extensions, including Amasty Shop by Brand, Amasty Product Labels, Amasty Advanced Review, Adyen Payment and Mageplaza Free Gift, and published the modules on the marketplace.",
      "Made Amasty Advanced Review work on the Rareseeds ScandiPWA storefront through new GraphQL endpoints, adding review filtering, up and down voting, comments, image uploads and star summaries.",
      "Leveraged Fastly CDN image optimization and lazy loading to serve device-sized images, improving load time and data efficiency by 5–10% and taking vaping.com to a 90+ PageSpeed score on desktop.",
    ],
  },
  {
    company: "Tomato Co., Ltd.",
    location: "Tokyo, Japan",
    positions: [{ title: "Website Developer", start: "2024-04", end: "2024-06" }],
    tasks: [
      "Built websites with a Japanese team in Tokyo and completed hands-on Angular training to strengthen front-end development skills.",
    ],
  },
  {
    company: "OISAA – Edufest",
    location: "Jakarta, Indonesia",
    positions: [
      {
        title: "Full-Stack Developer & Head of IT Division",
        start: "2020-12",
        end: "2022-06",
      },
    ],
    tasks: [
      "Initiated the procurement of the Education Festival registration website and integrated it with Google services, including Google Forms and Google Drive, making the event visible and accessible to people in every region of Indonesia.",
      "Designed the MySQL database in Navicat down to the external (user-view) level and implemented it with Laravel Eloquent (PHP), giving each user a role-based view of event data.",
      "Launched an event registration platform built with Laravel (PHP), MySQL, Bootstrap, jQuery and HTML, with REST API endpoints any front end can consume, supporting 40+ agenda sessions and 100+ speakers and recording 8,000+ registrants.",
      "Engineered an AI service with the Google API and a PHP library that generated the list of certificate-eligible participants from online event attendance, achieving 100% reliability in testing.",
      "Supervised a 4-person development team and prepared the project budget, achieving 90% on-time delivery with Jira Kanban boards and 80% cost savings through GitHub Student Developer Pack benefits.",
    ],
  },
];

/** Shown under "Organizations" on the resume page. */
export const organizations: Experience[] = [
  {
    company: "International Student Society of Indonesia UTM",
    location: "Johor Bahru, Malaysia",
    positions: [
      {
        title: "Event Director, Computing Test Preparation",
        start: "2019-10",
        end: "2020-02",
      },
    ],
    tasks: [
      "Led the event committee and partnered with final-year students to deliver mentoring sessions, with 90% of attendees passing the subject taught.",
      "Spearheaded event promotion to Indonesian students on campus through Instagram and the campus wall magazine, attracting 100+ registrants and 60+ attendees from the Indonesian student community.",
      "Mentored first- and second-year students in Digital Logic and Programming Technique, reducing the number of Indonesian students repeating these courses by 80%.",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "B.Cs. in Software Engineering",
    school: "University Technology of Malaysia",
    location: "Johor Bahru, Malaysia",
    start: "2019-02",
    end: "2023-02",
    grade: "3.88/4",
  },
];
