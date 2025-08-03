const gmailService = require("./gmailService");
const {extractCompanyId} = require("../utils/subjectParser");
const documentService = require("./documentService");
const metadataStore = require("../db/metaDataStore");

async function processEmails() {
    console.log('Checking for new emails...');
    const messages = await gmailService.listUnreadMessages();
    for (const msg of messages) {
        try {
            const parsed = await gmailService.getMessageContent(msg.id);
            if (!parsed) continue;

            const companyId = extractCompanyId(parsed.subject);
            if (!companyId) continue;

            for (const attachment of parsed.attachments) {
                try {
                    const savedFilename = await documentService.addDocumentToCompany(companyId, attachment.content, attachment.filename);
                    const savedMetadata = metadataStore.saveMetadata(companyId, savedFilename);

                    io.emit('new-document', savedMetadata);

                } catch (error) {
                    console.error(`Failed to process attachment ${attachment.filename}:`, error);
                }
            }

            await gmailService.markAsRead(msg.id);
        } catch (error) {
            console.error(`Error processing message ID ${msg.id}:`, error);
        }
    }
}

module.exports = {processEmails};
