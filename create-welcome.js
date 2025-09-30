const fs = require('fs');

// Créer le fichier welcome.txt avec 'Hello Node'
fs.writeFileSync('welcome.txt', 'Hello Node');
console.log('welcome.txt créé');
