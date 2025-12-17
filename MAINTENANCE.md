# Resume Maintenance Guide

Simple HTML-to-PDF resume generator using Puppeteer.

## Quick Start

### Generate PDF
```bash
node export.js
```

That's it! Your `resume.pdf` will be created.

---

## Making Changes

### 1. Update Content (Text, Experience, Education)

**File:** `resume.html`

Just edit the HTML directly:
- Change your name, contact info, job titles
- Add/remove bullet points
- Update dates, companies, projects
- Modify any text content

### 2. Adjust Styling (Spacing, Fonts, Colors)

**File:** `style.css`

All styling parameters are at the **TOP** of the file as CSS variables.

**Examples:**

Want bigger name? Change:
```css
--font-size-name: 26pt;  /* Make it 28pt or 30pt */
```

Need more space between sections? Change:
```css
--margin-section-bottom: 12px;  /* Make it 14px or 16px */
```

Resume too long? Make everything smaller:
```css
--font-size-base: 10pt;  /* Try 9.5pt or 9pt */
--margin-section-bottom: 12px;  /* Try 10px or 8px */
```

### 3. Export Settings

**File:** `export.js`

- **PDF Scale:** Line 60 - Adjust scale (1.0 = 100%, 0.95 = 95%)
- **Page Size:** Line 51 - Change format ('A4', 'Letter', etc.)

---

## CSS Variables Reference

All variables are in `:root` at the top of `style.css`:

### Colors
- `--color-text` - Main text color (#000)
- `--color-text-muted` - Secondary text (#333)
- `--color-background` - Page background (#f5f5f5)
- `--color-paper` - Resume background (#fff)
- `--color-border` - Border color (#000)

### Font Sizes
- `--font-size-name` - Your name (26pt)
- `--font-size-subtitle` - Job title subtitle (10.5pt)
- `--font-size-section-header` - Section headers (11pt)
- `--font-size-job-bullets` - Experience bullets (9.5pt)
- etc. (all labeled clearly in CSS)

### Spacing
- `--margin-section-bottom` - Space between sections (12px)
- `--margin-bullet-bottom` - Space between bullets (2px)
- `--gap-projects-grid` - Space between project columns (12px)
- etc. (all labeled clearly in CSS)

### Print-Specific
Variables ending in `-print` apply only to PDF generation:
- `--padding-container-print` - Tighter padding for PDF (10mm 12mm)
- `--margin-section-bottom-print` - Tighter section spacing (10px)
- `--line-height-print` - Tighter line spacing (1.25)

---

## Tips for One-Page Fit

### Make Resume Shorter:
1. Reduce font sizes (especially `--font-size-base`)
2. Reduce margins (`--margin-section-bottom`, `--margin-bullet-bottom`)
3. Reduce line heights (`--line-height-tight` from 1.3 to 1.25)
4. Reduce padding (`--padding-container`)

### Make Resume Longer:
1. Increase font sizes
2. Increase margins and padding
3. Increase line heights
4. Increase gaps between grid columns

### Quick Test:
After making changes, open `resume.html` in your browser to preview before generating PDF.

---

## File Structure

```
resume/
├── resume.html           # Content (edit this for text changes)
├── style.css            # Styling (all variables at top)
├── export.js            # PDF generation script
├── resume.pdf           # Generated output
├── package.json         # Dependencies
└── MAINTENANCE.md       # This file
```

---

## Troubleshooting

**Problem:** PDF is 2 pages instead of 1
- **Solution:** Reduce spacing/font sizes in CSS variables

**Problem:** Text is cut off in PDF
- **Solution:** Reduce `scale` in export.js or reduce content

**Problem:** Changes not showing in PDF
- **Solution:** Make sure you regenerated PDF with `node export.js`

**Problem:** Fonts look different in PDF vs browser
- **Solution:** Normal! Puppeteer renders slightly differently. Test in PDF.

---

## Best Practices

1. **Always backup** before major changes
2. **Test in browser first** (open resume.html)
3. **Generate PDF to verify** final output
4. **Keep it simple** - resist adding complex features
5. **One change at a time** - easier to debug

---

## Need Help?

1. Check CSS variables at top of `style.css` - most changes can be made there
2. Variables are clearly named: `--margin-section-bottom` = margin at bottom of sections
3. Print variables (`--*-print`) override screen values for PDF generation


