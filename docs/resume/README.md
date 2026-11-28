# Resume source

`public/Baron-Resume.pdf` (linked from the site) is built from these files.

- `Baron-Resume.docx`: editable Word version. Edit it in Word and export to PDF, or
- `build-resume.js`: the script that generates the `.docx` (uses the [`docx`](https://www.npmjs.com/package/docx) package).

To rebuild with the script:

```bash
npm install --no-save docx
node docs/resume/build-resume.js            # writes docs/resume/Baron-Resume.docx
soffice --headless --convert-to pdf --outdir public docs/resume/Baron-Resume.docx
```

Keep it to one page, and keep the wording in step with `src/content/experience.ts`.
