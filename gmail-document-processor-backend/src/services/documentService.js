const fs = require('fs');
const path = require('path');

async function addDocumentToCompany(companyId, fileBuffer, filename) {
    try {
        console.log(`Adding document to company: ${companyId}, file: ${filename}`);

        const companyDir = path.join(__dirname, '../../uploads', companyId);
        if (!fs.existsSync(companyDir)) {
            fs.mkdirSync(companyDir, { recursive: true });
        }

        const timestamp = Date.now();
        const ext = path.extname(filename);
        const baseName = path.basename(filename, ext);
        const uniqueFilename = `${baseName}_${timestamp}${ext}`;

        const filePath = path.join(companyDir, uniqueFilename);
        await fs.promises.writeFile(filePath, fileBuffer);
        console.log(`Saved file to ${filePath}`);

        return uniqueFilename;
    } catch (error) {
        console.error(`Error adding document for company ${companyId}:`, error);
        throw error;
    }
}

module.exports = { addDocumentToCompany };
