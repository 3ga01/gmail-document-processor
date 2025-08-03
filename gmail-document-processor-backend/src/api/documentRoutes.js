const express = require('express');
const router = express.Router();
const metadataStore = require('../db/metadataStore');
const {join} = require("node:path");

router.get('/documents', (req, res) => {
    try {
        const documents = metadataStore.listMetadata();
        res.json(documents);
    } catch (error) {
        console.error('Error fetching documents metadata:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.get('/documents/:id/download', (req, res) => {
    const doc = metadataStore.getMetadataById(parseInt(req.params.id));
    if (!doc) {
        return res.status(404).json({ message: 'Document not found' });
    }
    const filePath = join(__dirname, '../../uploads', doc.companyId, doc.filename);
    res.download(filePath, doc.filename);
});

module.exports = router;
