const fs = require('fs');
const path = require('path');

const METADATA_FILE = path.join(__dirname, '../../uploads/metadata.json');
let documents = [];

// Load from disk
function loadMetadata() {
    if (fs.existsSync(METADATA_FILE)) {
        try {
            const data = fs.readFileSync(METADATA_FILE, 'utf8');
            documents = JSON.parse(data);
            console.log(`Loaded ${documents.length} documents from disk`);
        } catch (error) {
            console.error('Failed to parse metadata.json:', error);
            process.exit(1);
        }
    } else {
        console.warn('metadata.json not found, starting with empty documents list');
        documents = [];
    }
}

// Watch for external changes
fs.watchFile(METADATA_FILE, (curr, prev) => {
    if (curr.mtime !== prev.mtime) {
        console.log('metadata.json file changed, reloading...');
        loadMetadata();
    }
});

// Immediately load on startup
loadMetadata();

function saveMetadata(companyId, filename) {
    const nextId = documents.length > 0 ? documents[documents.length - 1].id + 1 : 1;
    const document = {
        id: nextId,
        companyId,
        filename,
        receivedAt: new Date(),
    };
    documents.push(document);
    persistMetadata();
    console.log(`Saved metadata:`, document);
    return document;
}

function persistMetadata() {
    try {
        fs.writeFileSync(METADATA_FILE, JSON.stringify(documents, null, 2));
    } catch (error) {
        console.error('Failed to persist metadata:', error);
    }
}

function listMetadata() {
    console.log(`Listing ${documents.length} document(s)`, documents);
    return documents;
}

function getMetadataById(id) {
    const document = documents.find(doc => doc.id === parseInt(id));
    console.log(`Fetching metadata for ID: ${id}`, document);
    return document;
}

module.exports = { saveMetadata, listMetadata, getMetadataById };
