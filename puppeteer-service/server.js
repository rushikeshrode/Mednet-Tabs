const express = require('express');
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

app.post('/generate-pdf', async (req, res) => {

    try {
        const data = req.body;

        const browser = await puppeteer.launch();
        const page = await browser.newPage();

        // Load HTML template
        let template = fs.readFileSync(
            path.join(__dirname, 'templates/report.html'),
            'utf8'
        );

        // Inject dynamic rows
        let rows = data.map(p => `
            <tr>
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>${p.gender}</td>
                <td>${p.prefixOf}</td>
            </tr>
        `).join('');

        template = template.replace('{{rows}}', rows);

        await page.setContent(template);

        const filePath = path.join(__dirname, 'output/report.pdf');

        await page.pdf({
            path: filePath,
            format: 'A4'
        });

        await browser.close();

        res.download(filePath);

    } catch (err) {
        console.error(err);
        res.status(500).send("PDF generation failed");
    }
});

app.listen(3000, () => console.log("Puppeteer running on 3000"));