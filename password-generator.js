// Générateur de mot de passe avec generate-password
const generatePassword = require('generate-password');

function genererMotDePasseAleatoire() {
  const password = generatePassword.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true
  });
  console.log(password);
}

genererMotDePasseAleatoire();
