const fs = require("fs");
const path = require("path");
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  ImageRun,
  ExternalHyperlink,
  AlignmentType,
  LevelFormat,
  BorderStyle,
  TabStopType,
  HorizontalPositionRelativeFrom,
  HorizontalPositionAlign,
  VerticalPositionRelativeFrom,
  VerticalPositionAlign,
  TextWrappingType,
  TextWrappingSide,
} = require("docx");

const dir = __dirname;
const FONT = "Times New Roman";
const BODY = 21; // 10.5pt
const WIDTH = 12240 - 2 * 864; // letter, 0.6" side margins
const right = [{ type: TabStopType.RIGHT, position: WIDTH }];

const t = (text, o = {}) => new TextRun({ text, font: FONT, size: BODY, ...o });
const link = (text, href, o = {}) =>
  new ExternalHyperlink({
    link: href,
    children: [t(text, { color: "0563C1", underline: {}, ...o })],
  });

const heading = (text) =>
  new Paragraph({
    spacing: { before: 180, after: 60 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 1 } },
    keepNext: true,
    children: [t(text, { bold: true, size: 23 })],
  });

// `roles` is a list of [title, dates], newest first: one line each.
const entry = (org, place, roles, first = false) => [
  new Paragraph({
    tabStops: right,
    spacing: { before: first ? 20 : 80 },
    keepNext: true,
    children: [t(org, { bold: true }), t(`\t${place}`, { bold: true })],
  }),
  ...roles.map(
    ([role, dates]) =>
      new Paragraph({
        tabStops: right,
        keepNext: true,
        children: [t(role, { italics: true }), t(`\t${dates}`, { italics: true })],
      }),
  ),
];

// A further role under the same employer, shown above its own bullets.
const role = (title, dates) =>
  new Paragraph({
    tabStops: right,
    spacing: { before: 60 },
    keepNext: true,
    children: [t(title, { italics: true }), t(`\t${dates}`, { italics: true })],
  });

const bullet = (...runs) =>
  new Paragraph({
    numbering: { reference: "dots", level: 0 },
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 20 },
    children: runs.map((r) => (typeof r === "string" ? t(r) : r)),
  });

const line = (label, text) =>
  new Paragraph({
    spacing: { after: 10 },
    children: [t(`${label}: `, { bold: true }), t(text)],
  });

const photo = new ImageRun({
  type: "jpg",
  data: fs.readFileSync(path.join(dir, "photo.jpg")),
  transformation: { width: 84, height: 112 },
  floating: {
    horizontalPosition: {
      relative: HorizontalPositionRelativeFrom.MARGIN,
      align: HorizontalPositionAlign.RIGHT,
    },
    verticalPosition: {
      relative: VerticalPositionRelativeFrom.MARGIN,
      align: VerticalPositionAlign.TOP,
    },
    wrap: { type: TextWrappingType.SQUARE, side: TextWrappingSide.LEFT },
    margins: { left: 114300 },
  },
  altText: { title: "Baron Gobi", description: "Portrait of Baron Gobi", name: "photo" },
});

const sep = () => t(" | ");
const children = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [photo, t("Baron Gobi Ramadhan Natanegara", { bold: true, size: 40 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 60 },
    children: [
      t("Jakarta, Indonesia"),
      sep(),
      link("Portfolio", "https://baron-gobi.vercel.app/"),
      sep(),
      link("LinkedIn", "https://www.linkedin.com/in/barongobirn/"),
      sep(),
      link("GitHub", "https://github.com/Barongobber"),
      sep(),
      t("+62 818-0392-6756"),
      sep(),
      link("barongobirn@gmail.com", "mailto:barongobirn@gmail.com"),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [
      t(
        "Adobe- and Hyvä-certified senior engineer with 4+ years spanning e-commerce to enterprise infrastructure, currently building Adobe Commerce storefronts at Scandiweb while strengthening DevSecOps at PT Freeport Indonesia. Already ships AI automation that teams use every day, and now aims to put AI engineering at the heart of the next chapter. Works comfortably across cultures, with teams in Latvia and Japan plus a degree from Malaysia.",
      ),
    ],
  }),

  heading("WORK EXPERIENCE"),
  ...entry(
    "PT Freeport Indonesia",
    "Jakarta, Indonesia",
    [["Application Infrastructure Engineer", "June 2025 – Present"]],
    true,
  ),
  bullet(
    "Led the Azure DevOps-to-GitHub migration team: planned the move of 500+ repositories, reported progress, kept deliverables on schedule and established a new CI/CD standard.",
  ),
  bullet(
    "Migrated 500+ code repositories with their CI/CD pipelines, using automation scripts to install CI/CD for 300+ applications across IaaS, PaaS and on-premises environments.",
  ),
  bullet(
    "Led the GitHub Advanced Security (GHAS) team in remediating 15,000+ vulnerabilities, prioritizing Critical and High severity findings, and delivered regular progress reports to executive management.",
  ),
  bullet(
    "Built an AI agentic workflow with GitHub Copilot that automates vulnerability remediation and submits fixes to affected repositories, boosting remediation numbers by 300% and successfully resolving 70% of the vulnerabilities it attempted.",
  ),
  bullet(
    "Drove adoption across the PTFI MIS team in Jakarta, running a hands-on workshop for every release and writing AI guidelines for operating the workflow.",
  ),

  ...entry("Scandiweb", "Remote · Riga, Latvia", [
    ["Senior Web Developer (Freelance)", "July 2024 – Present"],
  ]),
  bullet(
    "Rehired on a freelance basis and promoted to Senior Web Developer in the Service Cloud team.",
  ),
  bullet(
    "Built a 24/7 AI automation system on a virtual private server that handles code changes end to end, from planning through testing, operated entirely from the Claude mobile app with no computer needed.",
  ),
  bullet(
    "Moved a teak furniture retailer’s category and product listing pages from Luma to Hyvä (Tailwind CSS, Alpine.js), rebuilding templates, filters, infinite scroll and a subcategory slider to match Figma designs at four breakpoints, from 320px to 1440px, following ADA accessibility practices.",
  ),
  bullet(
    "Restyled 100+ content, cart, checkout and account pages for the same retailer, and rebuilt add-to-cart popups, the wishlist and a product gallery with Vimeo video, resolving a conflict between Amasty and Mageplaza extensions.",
  ),
  bullet(
    "Wrote a Magento data patch that moved all category and listing pages to the new design on deployment and removed outdated content, then restructured heading tags on the homepage, category and product pages for SEO.",
  ),
  role("Web Developer", "March 2022 – February 2024"),
  bullet(
    "Optimized the React-based ScandiPWA storefront of a Magento 2 (PHP) application, raising Google PageSpeed Insights scores from 65+ to 90+ on both mobile and desktop.",
  ),
  bullet(
    "Developed front-end PWA compatibility for third-party extensions, including Amasty Shop by Brand, Amasty Product Labels, Amasty Advanced Review, Adyen Payment and Mageplaza Free Gift, and published the modules on the ",
    link("marketplace", "https://marketplace.scandipwa.com/"),
    ".",
  ),
  bullet(
    "Made Amasty Advanced Review work on the Rareseeds ScandiPWA storefront through new GraphQL endpoints, adding review filtering, up and down voting, comments, image uploads and star summaries.",
  ),
  bullet(
    "Leveraged Fastly CDN image optimization and lazy loading to serve device-sized images, improving load time and data efficiency by 5–10% and taking vaping.com to a 90+ PageSpeed score on desktop.",
  ),

  ...entry("Tomato Co., Ltd.", "Tokyo, Japan", [
    ["Website Developer", "April 2024 – June 2024"],
  ]),
  bullet(
    "Built websites with a Japanese team in Tokyo and completed hands-on Angular training to strengthen front-end development skills.",
  ),

  ...entry(
    "Overseas Indonesian Students’ Association Alliance – Edufest",
    "Jakarta, Indonesia",
    [["Full-Stack Developer & Head of IT Division", "December 2020 – June 2022"]],
  ),
  bullet(
    "Initiated the procurement of the Education Festival registration website and integrated it with Google Forms and Google Drive, making the event visible and accessible to people in every region of Indonesia.",
  ),
  bullet(
    "Designed the MySQL database in Navicat down to the external (user-view) level and implemented it with Laravel Eloquent (PHP), giving each user a role-based view of event data.",
  ),
  bullet(
    "Launched an event registration platform built with Laravel (PHP), MySQL, Bootstrap, jQuery and HTML, with REST API endpoints any front end can consume, supporting 40+ agenda sessions and 100+ speakers and recording 8,000+ registrants.",
  ),
  bullet(
    "Engineered an AI service with the Google API and a PHP library that generated the list of certificate-eligible participants from online event attendance, achieving 100% reliability in testing.",
  ),
  bullet(
    "Supervised a 4-person development team and prepared the project budget, achieving 90% on-time delivery with Jira Kanban boards and 80% cost savings through GitHub Student Developer Pack benefits.",
  ),

  heading("ORGANIZATIONS"),
  ...entry(
    "International Student Society of Indonesia UTM",
    "Johor Bahru, Malaysia",
    [["Event Director, Computing Test Preparation", "October 2019 – February 2020"]],
    true,
  ),
  bullet(
    "Led the event committee and partnered with final-year students to deliver mentoring sessions, with 90% of attendees passing the subject taught.",
  ),
  bullet(
    "Spearheaded event promotion to Indonesian students on campus through Instagram and the campus wall magazine, attracting 100+ registrants and 60+ attendees.",
  ),
  bullet(
    "Mentored first- and second-year students in Digital Logic and Programming Technique, reducing the number of Indonesian students repeating these courses by 80%.",
  ),

  heading("EDUCATION"),
  ...entry(
    "University Technology of Malaysia",
    "Johor Bahru, Malaysia",
    [
      [
        "Bachelor of Computer Science (Software Engineering), CGPA 3.88/4.00",
        "February 2019 – February 2023",
      ],
    ],
    true,
  ),
  bullet(
    t("Awards: ", { bold: true }),
    "International Scholar Award, Faculty of Computing (2022); Dean’s List Awardee, every semester; Highest Distinction Student, Perhimpunan Pelajar Indonesia UTM (2021 & 2022); Karawang Scholarship Awardee.",
  ),

  heading("CERTIFICATIONS"),
  bullet(
    "Adobe Certified Expert – Adobe Commerce Developer (September 2024 – September 2028) – ",
    link(
      "View credential",
      "https://certification.adobe.com/credential/verify/125b4f29-7eda-4490-a66b-32d5c9c9e647/linkedin",
    ),
  ),
  bullet(
    "Adobe Certified Expert – Adobe Commerce Front-End Developer (April 2025 – September 2028) – ",
    link(
      "View credential",
      "https://certification.adobe.com/credential/verify/68d9eb90-2463-11f0-9883-42010a40002a/linkedin",
    ),
  ),
  bullet(
    "Hyvä Certified Associate Developer (September 2026) – ",
    link(
      "View credential",
      "https://www.credly.com/badges/217c5a7d-92ee-4515-9b36-2d562bc155c6/public_url",
    ),
  ),

  heading("SKILLS & LANGUAGES"),
  line(
    "Languages & Frameworks",
    "PHP (Laravel, Magento 2, Hyvä) | JavaScript & TypeScript (React.js, Alpine.js, jQuery, Angular) | HTML, CSS, Tailwind CSS, SCSS & Bootstrap | Java | C++",
  ),
  line("Data & APIs", "MySQL | Redis | Elasticsearch | GraphQL | REST APIs"),
  line(
    "DevOps & Security",
    "Git & GitHub | GitHub Actions & CI/CD | GitHub Advanced Security | Docker | Azure & Azure DevOps | Linux | Nginx | Fastly CDN",
  ),
  line("AI & Automation", "GitHub Copilot | Claude | Hermes | AI agentic workflows"),
  line("Tools", "Jira | Figma | Postman | Navicat"),
  line(
    "Soft Skills",
    "Collaboration, Leadership, Teamwork, Communication, Problem-Solving and Presentation",
  ),
  line(
    "Languages",
    "English (business level; 4+ years with an EU-based company), Indonesian (native), Japanese (basic)",
  ),
];

const doc = new Document({
  creator: "Baron Gobi",
  title: "Baron Gobi – Resume",
  styles: {
    default: {
      document: {
        run: { font: FONT, size: BODY },
        paragraph: { spacing: { line: 246 } },
      },
    },
  },
  numbering: {
    config: [
      {
        reference: "dots",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 360, hanging: 240 } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 600, bottom: 600, left: 864, right: 864 },
        },
      },
      children,
    },
  ],
});

Packer.toBuffer(doc).then((b) =>
  fs.writeFileSync(path.join(dir, "Baron-Resume.docx"), b),
);
