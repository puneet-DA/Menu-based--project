const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const twilio = require("twilio");
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Twilio credentials from environment
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;  
const client = twilio(accountSid, authToken);

app.post("/send-sms", (req, res) => {
    const { to, message } = req.body;

    client.messages
        .create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: to
        })
        .then(message => res.send({ success: true, sid: message.sid }))
        .catch(err => res.status(500).send({ success: false, error: err.message }));
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
