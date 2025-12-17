const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

(async () => {
  try {
    // Delete existing PDF if it exists
    const pdfPath = path.resolve('./resume.pdf');
    if (fs.existsSync(pdfPath)) {
      fs.unlinkSync(pdfPath);
    }

    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox']
    });
    
    const page = await browser.newPage();

    await page.setViewport({
      width: 1024,
      height: 1400,
      deviceScaleFactor: 2,
    });

    const htmlPath = path.resolve('./resume.html');
    
    await page.goto(`file://${htmlPath}`, {
      waitUntil: ['networkidle0', 'domcontentloaded'],
    });

    await page.addStyleTag({
      content: `
        @page {
          size: A4 !important;
          margin: 0 !important;
        }
        
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      `
    });

    await page.waitForSelector('.resume');
    await new Promise(resolve => setTimeout(resolve, 1000));

    await page.pdf({
      path: 'resume.pdf',
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: {
        top: '0',
        bottom: '0',
        left: '0',
        right: '0'
      },
      scale: 1.0,
    });

    console.log('✨ PDF generated successfully!');
    await browser.close();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
})();
