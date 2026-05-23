const nodemailer = require("nodemailer");
const cron = require("node-cron");
const fs = require("fs");
const path = require("path");

const EMAIL = "tobibegoodfellaformasa@gmail.com";
const PASSWORD = "yupw jbhr dlqd ytdc";
const RECIPIENT = "Brennerchepngeno@gmail.com";

const sentences = [
  "Good morning, Brenner...How did you sleep? :)",
  "I hope this motivates you with your work today...",
  "I hope you slept well, Brennerrrrr...I slept like a baby.",
  "Today's image ought to really excite you.",
  "Here's your breakfast you dirty perv.",
  "Oh I bet you were just dreaming about today's morning wood...",
  "Ohio, Brenner.",
  "Well, well, well...Look what the cat dragged in...It's Brenner's long awaited morning meat.",
  "Nice nap, Brenner? Don't worry, this will wake you up...",
  "Brenner, I fucking hate you. I hope you know that.",
  "Are you beginning to enjoy our little chats, Brenner? No just the juicy pictures...", 
  "This disgusting one has your name written all over it, Brennerrrr!"
];

const imageFolder = path.join(__dirname, "images");

// Gmail email sender setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL,
    pass: PASSWORD
  }
});

// picks random item from list
function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// sends email
async function sendEmail() {
  const images = fs.readdirSync(imageFolder);

  if (!images.length) {
    console.log("No images found.");
    return;
  }

  const image = randomItem(images);
  const sentence = randomItem(sentences);

  const mailOptions = {
    from: EMAIL,
    to: RECIPIENT,
    subject: "Good Morning ☀️",
    text: sentence,
    attachments: [
      {
        filename: image,
        path: path.join(imageFolder, image)
      }
    ]
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent:", new Date().toLocaleString());
  } catch (err) {
    console.log("Error sending email:", err);
  }
}

// runs every day at 8:00 AM
cron.schedule("0 8 * * *", () => {
  console.log("Running scheduled email...");
  sendEmail();
});

console.log("Email scheduler running...");