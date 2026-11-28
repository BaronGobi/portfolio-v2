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
const BODY = 20; // 10pt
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
    spacing: { before: 100, after: 40 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 1 } },
    keepNext: true,
    children: [t(text, { bold: true, size: 22 })],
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

const bullet = (...runs) =>
  new Paragraph({
    numbering: { reference: "dots", level: 0 },
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 0 },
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
        "Adobe-certified Magento developer experienced in optimizing website performance, integrating third-party applications via APIs and building user interfaces. Tech-savvy, ambitious and quick to seize new opportunities, with a strong record of teamwork and project leadership. Seeking a web development role to deepen my expertise and make a meaningful impact on the team and company.",
      ),
    ],
  }),

  heading("WORK EXPERIENCE"),
  ...entry(
    "Scandiweb",
    "Remote · Riga, Latvia",
    [
      ["Senior Web Developer", "July 2024 – Present"],
      ["Web Developer", "March 2022 – February 2024"],
    ],
    true,
  ),
  bullet(
    "Optimized the React-based ScandiPWA storefront of a Magento 2 (PHP) application, raising Google PageSpeed Insights scores from 65+ to 90+ on both mobile and desktop.",
  ),
  bullet(
    "Built a stuck-order reminder feature in Magento 2 (PHP) that emails the store’s customer service team, enabling them to resolve stuck production orders manually.",
  ),
  bullet(
    "Leveraged CMA (Create Magento App) to run every Magento 2 dependency, including Redis, Elasticsearch, Nginx and MariaDB, in Docker containers.",
  ),
  bullet(
    "Developed front-end PWA compatibility for third-party extensions, including Amasty Shop by Brand, Amasty Product Labels, Amasty Advanced Review, Adyen Payment and Mageplaza Free Gift, and published the modules on the ",
    link("marketplace", "https://marketplace.scandipwa.com/"),
    ".",
  ),
  bullet(
    "Leveraged Fastly CDN image optimization to serve images sized for each user’s device, improving load time and data efficiency by 5–10%.",
  ),

  ...entry("Tomato Co., Ltd.", "Tokyo, Japan", [
    ["Website Developer", "April 2024 – June 2024"],
  ]),
  bullet(
    "Completed hands-on Angular training to strengthen front-end development skills.",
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
    "Launched an event registration platform built with Laravel (PHP), MySQL, Bootstrap, jQuery and HTML, supporting 40+ agenda sessions and 100+ speakers and recording 8,000+ registrants.",
  ),
  bullet(
    "Engineered an AI service with the Google API and a PHP library that generated the list of certificate-eligible participants from online event attendance, achieving 100% reliability in testing.",
  ),
  bullet(
    "Supervised a 4-person development team and prepared the project budget, achieving 90% on-time delivery with Jira Kanban boards and 80% cost savings through GitHub Student Developer Pack benefits.",
  ),

  heading("LEADERSHIP EXPERIENCE"),
  ...entry(
    "Test Preparation Indonesian Student Society",
    "Johor Bahru, Malaysia",
    [["Event Director", "October 2019 – February 2020"]],
    true,
  ),
  bullet(
    "Led the event committee and partnered with final-year students to deliver mentoring sessions, with 90% of attendees passing the subject taught.",
  ),
  bullet(
    "Spearheaded event promotion to Indonesian students on campus through Instagram and the campus wall magazine, attracting 100+ registrants and 60+ attendees from the Indonesian student community.",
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
    "International Scholar Award, Faculty of Computing (2022); Dean’s List Awardee; Highest Distinction Student, Perhimpunan Pelajar Indonesia UTM (2021 & 2022); Karawang Scholarship Awardee.",
  ),
  bullet(
    "Authored the Software Design Document (package, component and sequence diagrams), Software Requirements Document (requirements elicitation) and Software Testing Document (black-box testing) for the PPI Edufest website procurement.",
  ),

  heading("CERTIFICATIONS"),
  bullet(
    "Adobe Certified Professional – Adobe Commerce Front-End Developer (July 2023) – ",
    link(
      "View credential",
      "https://www.credly.com/badges/5a242698-e37b-4e29-b1ab-9e496b6ff166/public_url",
    ),
  ),
  bullet(
    "Adobe Certified Professional – Adobe Commerce Developer (August 2023) – ",
    link(
      "View credential",
      "https://www.credly.com/badges/437401c2-d4fb-4a80-8e99-1c897d59159d/public_url",
    ),
  ),

  heading("SKILLS, LANGUAGES & INTERESTS"),
  line(
    "Technical Skills",
    "PHP (Laravel, Magento 2) | JavaScript (React.js, jQuery) | HTML, CSS & Bootstrap | SQL & NoSQL (MySQL, Redis) | GraphQL | REST APIs | Git & GitHub | Linux | Nginx | Jira | Java | C++",
  ),
  line(
    "Soft Skills",
    "Collaboration, Leadership, Teamwork, Communication, Problem-Solving and Presentation",
  ),
  line(
    "Languages",
    "English (business level; 4+ years with an EU-based company), Indonesian (native), Japanese (basic)",
  ),
  line(
    "Interests",
    "Mobile and Web Development, Mentoring, Traveling, Gaming, Learning New Things",
  ),
];

const doc = new Document({
  creator: "Baron Gobi",
  title: "Baron Gobi – Resume",
  styles: {
    default: {
      document: {
        run: { font: FONT, size: BODY },
        paragraph: { spacing: { line: 228 } },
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
          margin: { top: 520, bottom: 460, left: 864, right: 864 },
        },
      },
      children,
    },
  ],
});

Packer.toBuffer(doc).then((b) =>
  fs.writeFileSync(path.join(dir, "Baron-Resume.docx"), b),
);
