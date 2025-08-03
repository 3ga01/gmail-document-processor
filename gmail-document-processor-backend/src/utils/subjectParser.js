function extractCompanyId(subject) {
    if (subject && subject.trim() !== '') {
        console.log(`Extracted company ID from subject: "${subject.trim()}"`);
        return subject.trim();
    } else {
        console.warn(`No subject provided to extract company ID.`);
        return null;
    }
}

module.exports = { extractCompanyId };
