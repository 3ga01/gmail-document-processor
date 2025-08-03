require('dotenv').config();
const express = require('express');
const http = require('http');
const cron = require('node-cron');
const cors = require('cors');
const socketIo = require('socket.io');

const documentRoutes = require('./api/documentRoutes');
const config = require('./config');
const emailProcessor = require('./services/emailProcessor');
const gmailAuthenticator = require('./services/gmailAuthenticator');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {origin: '*'}
});


global.io = io;

(async () => {
    await gmailAuthenticator.authenticate();
    cron.schedule('* * * * *', emailProcessor.processEmails);
    console.log('Gmail processor started and polling every minute...');

    app.use(cors());
    app.use(express.json());
    app.use('/api', documentRoutes);

    server.listen(config.port, () => console.log(`API server running on port ${config.port}`));
})();
