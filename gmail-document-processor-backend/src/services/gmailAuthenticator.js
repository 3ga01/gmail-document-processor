const config = require("../config");
const gmailService = require("./gmailService");
const { google } = require('googleapis');
const { OAuth2 } = google.auth;

async function authenticate() {
    try {
        const oAuth2Client = new OAuth2(
            config.gmailClientId,
            config.gmailClientSecret,
        );
        oAuth2Client.setCredentials({
            refresh_token: config.gmailRefreshToken,
        });

        await gmailService.initializeGmail(oAuth2Client);
        console.log('Authentication with OAuth2 successful');
    } catch (error) {
        console.error('Failed to authenticate with Gmail API:', error);
        process.exit(1);
    }
}

module.exports = { authenticate };
