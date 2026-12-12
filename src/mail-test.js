import nodemailer from 'nodemailer';

var transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 25,
  auth: {
    user: "6272d85829f093",
    pass: "64167327268b57"
  }
});

transport.sendMail({
  from: "Private Person <from@example.com>",
  to: "A Test User <to@example.com>",
  subject: "Hello from Mailtrap",
  text: "This is a test e-mail message."
}, (error, info) => {   
  if (error) {
    return console.log(error);
  }
  console.log("Message sent: %s", info.messageId);
});