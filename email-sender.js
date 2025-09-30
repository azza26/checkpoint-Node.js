const nodemailer = require('nodemailer');

// Fonction pour envoyer un email avec nodemailer
async function sendEmail() {
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'your_email@gmail.com',
      pass: 'your_password' 
    }
  });

  let info = await transporter.sendMail({
    from: 'your_email@gmail.com', // Adresse de l'expéditeur
    to: 'recipient_email@gmail.com', // Adresse du destinataire
    subject: 'Hello from Node.js',
    text: 'This is a test email sent from Node.js!',
    html: '<b>This is a test email sent from Node.js!</b>'
  });

  console.log('Message envoyé : %s', info.messageId);
}

sendEmail().catch(console.error);
