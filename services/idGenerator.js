const puppeteer = require('puppeteer');

const generateIDCard = async (userData) => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // ID Card ka HTML design (Saylani Style)
    const content = `
    <html>
    <head>
        <style>
            .id-card { width: 350px; height: 200px; border: 2px solid #004d99; border-radius: 10px; padding: 10px; font-family: Arial; }
            .header { background: #004d99; color: white; text-align: center; padding: 5px; border-radius: 5px; }
            .details { margin-top: 10px; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class="id-card">
            <div class="header">SAYLANI MASS IT TRAINING</div>
            <div class="details">
                <p><strong>Name:</strong> ${userData.full_name}</p>
                <p><strong>Program:</strong> ${userData.program}</p>
                <p><strong>CNIC:</strong> ${userData.cnic}</p>
                <p><strong>ID Number:</strong> ${Math.floor(Math.random() * 100000)}</p>
            </div>
        </div>
    </body>
    </html>`;

    await page.setContent(content);
    const pdfBuffer = await page.pdf({ format: 'A6' });
    await browser.close();
    return pdfBuffer;
};

module.exports = { generateIDCard };