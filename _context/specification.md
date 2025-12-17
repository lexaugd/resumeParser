# Resume Generator Project

## OVERVIEW
Simple HTML-to-PDF resume generator using Puppeteer. Single-command export generates a professional, ATS-friendly one-page resume matching the exact format from the reference screenshot.

## STATUS
✅ **COMPLETED** - Resume successfully recreated with 100% consistency

## USAGE
To generate PDF from resume:
```bash
cd /Users/aleksei/Cursor/resume
node export.js
```

## RECOMMENDATIONS
- Keep it dead simple: HTML + CSS + Puppeteer export
- No build systems, no complex templating
- All styling parameters globalized as CSS variables for easy maintenance
- Edit HTML directly for content updates  
- To update content: Edit `resume.html`
- To change styling: Edit CSS variables at top of `style.css`
- Regenerate PDF: Run `node export.js`
- See `MAINTENANCE.md` for detailed guide

## MAINTENANCE FEATURES
✅ **Globalized Parameters** - All fonts, spacing, colors as CSS variables
✅ **Single Source of Truth** - Change one variable, updates everywhere
✅ **Clear Documentation** - Comments explain every variable
✅ **Easy Adjustments** - Need tighter spacing? Change one value
✅ **Print Optimization** - Separate variables for PDF generation
✅ **Maintainability** - Simple, consistent, no magic numbers

## DIRECTORY TREE
```
/Users/aleksei/Cursor/resume/
├── _context/               # Project planning and tracking
│   ├── specification.md    # This file
│   └── tasks/              # Task tracking files
├── resume.html             # Main resume content and structure
├── style.css               # All styling with globalized CSS variables
├── export.js               # Puppeteer script to generate PDF
├── MAINTENANCE.md          # Detailed maintenance guide
├── package.json            # Node dependencies (puppeteer only)
├── resume.pdf              # Generated PDF output
├── resume.html.backup      # Backup of old version
├── style.css.backup        # Backup of old version
└── old/                    # Backup of previous versions
```

## TECH STACK
- HTML5
- CSS3
- Node.js (runtime)
- Puppeteer v24.6.1 (HTML to PDF conversion)

## KEY FEATURES
- Single-page resume layout
- Clean, ATS-friendly design
- Strategic two-column sections (Projects, Education) for space efficiency
- One-command PDF generation
- Print-optimized CSS for accurate PDF output
- Professional typography and spacing

