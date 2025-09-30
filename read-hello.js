const fs = require('fs');

// Lire le fichier hello.txt et afficher son contenu
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading hello.txt:', err);
    return;
  }
  console.log(data);
});
