const { google } = require('googleapis');
const { simpleParser } = require('mailparser');
const config = require('../config');

let gmail;

async function initializeGmail(auth) {
    gmail = google.gmail({ version: 'v1', auth });
    console.log('Gmail service initialized');
}

async function listUnreadMessages() {
    try {
        const res = await gmail.users.messages.list({
            userId: config.gmailUserId,
            q: 'is:unread has:attachment',
        });
        const messages = res.data.messages || [];
        console.log(`Found ${messages.length} unread message(s) with attachments`);
        return messages;
    } catch (error) {
        console.error('Error listing unread messages:', error);
        return [];
    }
}

async function getMessageContent(messageId) {
    try {
        const res = await gmail.users.messages.get({
            userId: config.gmailUserId,
            id: messageId,
            format: 'raw',
        });
        const buffer = Buffer.from(res.data.raw, 'base64');
        const parsed = await simpleParser(buffer);
        console.log(`Parsed email with subject: "${parsed.subject}"`);
        return parsed;
    } catch (error) {
        console.error(`Error fetching message content for ID ${messageId}:`, error);
        return null;
    }
}

async function markAsRead(messageId) {
    try {
        await gmail.users.messages.modify({
            userId: config.gmailUserId,
            id: messageId,
            requestBody: { removeLabelIds: ['UNREAD'] },
        });
        console.log(`Marked message ID ${messageId} as read`);
    } catch (error) {
        console.error(`Error marking message ID ${messageId} as read:`, error);
    }
}

module.exports = {
    initializeGmail,
    listUnreadMessages,
    getMessageContent,
    markAsRead,
};
